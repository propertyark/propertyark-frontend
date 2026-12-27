import { api } from "@/services/axios";
import axios from "axios";
import { useAuthStore } from "@/store/auth.store";
import type {
  ChatMessage,
  ChatParticipant,
  ChatSession,
  ChatSessionStatus,
  ChatSessionType,
  CreateDirectChatInput,
  CreateSupportRequestInput,
  SendChatMessageInput,
  StaffAvailability,
  StaffStatusInput,
  SupportPriority,
  SupportRequest,
} from "@/features/messages/types/chat.types";

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord {
  return value && typeof value === "object" ? (value as UnknownRecord) : {};
}

function text(source: UnknownRecord, keys: string[], fallback = "") {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return fallback;
}

function numberValue(source: UnknownRecord, keys: string[], fallback = 0) {
  for (const key of keys) {
    const value = Number(source[key]);
    if (Number.isFinite(value)) return value;
  }
  return fallback;
}

function booleanValue(source: UnknownRecord, keys: string[]) {
  return keys.some((key) => source[key] === true);
}

function isDuplicateConstraintError(error: unknown) {
  if (!axios.isAxiosError(error)) return false;

  const response = JSON.stringify(error.response?.data ?? "").toLowerCase();
  return (
    response.includes("unique constraint") ||
    response.includes("duplicate entry")
  );
}

function identifier(source: UnknownRecord, keys: string[]) {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value.trim()) return value;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const nestedId = text(asRecord(value), ["id", "_id"]);
      if (nestedId) return nestedId;
    }
  }
  return "";
}

function collectIdentifierCandidates(value: unknown) {
  const candidates: string[] = [];
  const visit = (current: unknown, key = "", depth = 0) => {
    if (depth > 4 || current == null) return;
    if (typeof current === "string") {
      if (/(^id$|id$|session|chat|conversation)/i.test(key)) {
        candidates.push(current);
      }
      return;
    }
    if (typeof current !== "object") return;
    if (Array.isArray(current)) {
      current.forEach((item) => visit(item, key, depth + 1));
      return;
    }
    Object.entries(asRecord(current)).forEach(([nestedKey, nestedValue]) =>
      visit(nestedValue, nestedKey, depth + 1),
    );
  };
  visit(value);
  return [...new Set(candidates)];
}

function unwrapRecord(value: unknown): UnknownRecord {
  let current = asRecord(value);
  for (let depth = 0; depth < 5; depth += 1) {
    const nested = current.data ?? current.result ?? current.payload;
    if (!nested || Array.isArray(nested) || typeof nested !== "object") break;
    current = asRecord(nested);
  }
  return current;
}

function unwrapEntity(value: unknown, entityKeys: string[]) {
  const root = unwrapRecord(value);
  for (const key of entityKeys) {
    const candidate = root[key];
    if (
      candidate &&
      typeof candidate === "object" &&
      !Array.isArray(candidate)
    ) {
      return unwrapRecord(candidate);
    }
  }
  return root;
}

function findRows(value: unknown, keys: string[]): unknown[] {
  const queue: unknown[] = [value];
  const visited = new Set<object>();

  while (queue.length) {
    const current = queue.shift();
    if (Array.isArray(current)) return current;
    if (!current || typeof current !== "object" || visited.has(current)) {
      continue;
    }
    visited.add(current);
    const source = asRecord(current);
    for (const key of keys) {
      if (Array.isArray(source[key])) return source[key] as unknown[];
    }
    for (const candidate of Object.values(source)) {
      if (candidate && typeof candidate === "object") queue.push(candidate);
    }
  }

  return [];
}

function normalizeParticipant(value: unknown): ChatParticipant | null {
  const source = asRecord(value);
  const id = text(source, ["id", "_id", "userId", "participantId"]);
  const name = text(source, ["fullName", "name", "displayName", "email"]);
  if (!id && !name) return null;

  return {
    id,
    name: name || "PropertyArk user",
    avatarUrl:
      text(source, ["avatarUrl", "avatar", "profilePicture", "image"]) || null,
    role: text(source, ["role", "userType"], "USER").toUpperCase(),
    isOnline: booleanValue(source, ["isOnline", "online"]),
  };
}

function normalizeSession(value: unknown, index = 0): ChatSession {
  const source = asRecord(value);
  const currentUserId =
    useAuthStore.getState().userId ?? useAuthStore.getState().user?.id ?? "";
  const counterpart = (
    Array.isArray(source.participants) ? source.participants : []
  )
    .map(asRecord)
    .find((entry) => {
      const id = text(entry, ["userId"], text(asRecord(entry.user), ["id"]));
      return Boolean(id && id !== currentUserId);
    });
  const participant = normalizeParticipant(
    source.participant ??
      source.otherParticipant ??
      source.recipient ??
      source.requester ??
      source.customer ??
      source.initiator ??
      source.createdBy ??
      source.vendor ??
      source.user ??
      counterpart?.user ??
      counterpart,
  );
  const lastMessageRecord = asRecord(source.lastMessage);
  const createdAt = text(
    source,
    ["createdAt", "startedAt"],
    new Date().toISOString(),
  );

  return {
    id: text(source, ["id", "_id", "sessionId"], `session-${index}`),
    supportRequestId:
      identifier(source, [
        "supportRequestId",
        "requestId",
        "request",
        "supportRequest",
        "supportId",
        "supportTicketId",
        "ticketId",
      ]) || null,
    type: text(
      source,
      ["type", "sessionType"],
      "DIRECT",
    ).toUpperCase() as ChatSessionType,
    status: text(
      source,
      ["status"],
      "ACTIVE",
    ).toUpperCase() as ChatSessionStatus,
    subject: text(source, ["subject", "title"], "Conversation"),
    propertyId:
      text(
        source,
        ["propertyId"],
        text(asRecord(source.property), ["id", "_id"]),
      ) || null,
    participant,
    lastMessage:
      text(source, ["lastMessageText", "preview"]) ||
      text(lastMessageRecord, ["content", "message", "text"]),
    unreadCount: numberValue(source, ["unreadCount", "unread", "newMessages"]),
    createdAt,
    updatedAt: text(
      source,
      ["updatedAt", "lastMessageAt"],
      text(lastMessageRecord, ["createdAt", "sentAt"], createdAt),
    ),
  };
}

export function normalizeChatMessage(value: unknown, index = 0): ChatMessage {
  const source = unwrapEntity(value, ["message", "chatMessage"]);
  const sender = asRecord(source.sender ?? source.user ?? source.author);

  return {
    id: text(source, ["id", "_id", "messageId"], `message-${index}`),
    sessionId: text(source, ["sessionId", "chatSessionId"]),
    senderId: text(source, ["senderId", "userId"], text(sender, ["id", "_id"])),
    senderName: text(
      source,
      ["senderName"],
      text(sender, ["fullName", "name"], "PropertyArk user"),
    ),
    senderAvatarUrl:
      text(
        source,
        ["senderAvatarUrl"],
        text(sender, ["avatarUrl", "avatar"]),
      ) || null,
    content: text(source, ["content", "message", "text"]),
    messageType: text(source, ["messageType", "type"], "text"),
    createdAt: text(
      source,
      ["createdAt", "sentAt", "timestamp"],
      new Date().toISOString(),
    ),
  };
}

function normalizeSupportRequest(value: unknown, index = 0): SupportRequest {
  const source = asRecord(value);
  const nestedSession =
    source.session ?? source.chatSession ?? source.conversation ?? source.chat;
  const nestedSessionSource = asRecord(nestedSession);
  const relatedRequest = asRecord(
    source.request ?? source.supportRequest ?? nestedSessionSource.request,
  );
  const session = normalizeSession(
    nestedSession && typeof nestedSession === "object" ? nestedSession : value,
    index,
  );
  // Chat-session records use `id` for the session, but support actions expect
  // the related support-request ID. Prefer that relation before the record ID.
  const requestId =
    identifier(source, [
      "requestId",
      "supportRequestId",
      "request",
      "supportRequest",
      "supportId",
      "supportTicketId",
      "ticketId",
    ]) ||
    session.supportRequestId ||
    text(source, ["id", "_id"], session.id);
  const sessionId = identifier(source, [
    "sessionId",
    "chatSessionId",
    "supportSessionId",
    "conversationId",
    "chatId",
    "session_id",
    "chat_session_id",
    "session",
    "chatSession",
    "conversation",
    "chat",
  ]);
  const requester = normalizeParticipant(
    source.requester ??
      source.customer ??
      source.initiator ??
      source.createdBy ??
      source.user ??
      nestedSessionSource.requester ??
      nestedSessionSource.customer ??
      nestedSessionSource.initiator ??
      nestedSessionSource.createdBy ??
      nestedSessionSource.user,
  );
  const explicitStatus = text(
    source,
    ["status"],
    text(nestedSessionSource, ["status"]),
  );
  const assignedStaffRecord = normalizeParticipant(
    source.assignedStaff ??
      source.assignedTo ??
      source.acceptedBy ??
      source.handledBy ??
      source.staff ??
      source.assignee ??
      nestedSessionSource.assignedStaff ??
      nestedSessionSource.assignedTo ??
      nestedSessionSource.acceptedBy ??
      nestedSessionSource.handledBy ??
      nestedSessionSource.staff ??
      nestedSessionSource.assignee,
  );
  const assignedStaffId =
    identifier(source, [
      "assignedStaffId",
      "assignedToId",
      "acceptedById",
      "handledById",
      "staffId",
      "assigneeId",
    ]) ||
    identifier(nestedSessionSource, [
      "assignedStaffId",
      "assignedToId",
      "acceptedById",
      "handledById",
      "staffId",
      "assigneeId",
    ]) ||
    identifier(relatedRequest, ["assignedStaffId"]);
  const assignedStaff =
    assignedStaffRecord ??
    (assignedStaffId
      ? {
          id: assignedStaffId,
          name: "Assigned staff",
          avatarUrl: null,
          role: "STAFF",
          isOnline: false,
        }
      : null);

  return {
    ...session,
    id: sessionId || session.id,
    status: (
      explicitStatus || (sessionId ? "ACTIVE" : "PENDING")
    ).toUpperCase() as ChatSessionStatus,
    updatedAt: text(source, ["resolvedAt", "updatedAt"], session.updatedAt),
    participant: requester ?? session.participant,
    requestId,
    sessionCandidates: collectIdentifierCandidates(value),
    type: "SUPPORT",
    description: text(source, ["description", "details", "message"]),
    priority: text(
      source,
      ["priority"],
      text(relatedRequest, ["priority"], "NORMAL"),
    ).toUpperCase() as SupportPriority,
    requester,
    assignedStaff,
    resolutionNote:
      text(source, ["resolutionNote", "resolution", "resolvedNote"]) || null,
  };
}

function normalizeStaff(value: unknown, index = 0): StaffAvailability {
  const source = asRecord(value);
  const participant = normalizeParticipant(
    source.user ?? source.staff ?? source,
  ) ?? {
    id: `staff-${index}`,
    name: "Support staff",
    avatarUrl: null,
    role: "STAFF",
    isOnline: false,
  };

  return {
    ...participant,
    isOnline:
      booleanValue(source, ["isOnline", "online"]) || participant.isOnline,
    isAvailable: booleanValue(source, ["isAvailable", "available"]),
    maxChats: numberValue(source, ["maxChats", "capacity"]),
    activeChats: numberValue(source, ["activeChats", "currentChats"]),
  };
}

async function resolveSupportSession(request: SupportRequest) {
  const candidates = [
    request.id,
    ...request.sessionCandidates,
    request.requestId,
  ].filter(
    (candidate, index, all) =>
      candidate &&
      !candidate.startsWith("session-") &&
      all.indexOf(candidate) === index,
  );

  for (const sessionId of candidates) {
    try {
      await api.get(`/chat/sessions/${sessionId}/messages`, {
        params: { page: 1, limit: 1 },
      });
      return { ...request, id: sessionId };
    } catch (error) {
      const status = asRecord(asRecord(error).response).status;
      if (status !== 404) throw error;
    }
  }

  throw new Error("Chat session not found for this support request.");
}

export const chatService = {
  async createDirect(input: CreateDirectChatInput) {
    try {
      const { data } = await api.post<unknown>("/chat/direct", input);
      return normalizeSession(
        unwrapEntity(data, ["session", "chat", "conversation"]),
      );
    } catch (error) {
      if (!isDuplicateConstraintError(error)) throw error;

      // A direct conversation may already exist for this pair. Treat the
      // endpoint as idempotent so booking and property CTAs can safely reopen it.
      const { data } = await api.get<unknown>("/chat/sessions", {
        params: { type: "DIRECT" },
      });
      const sessions = findRows(data, [
        "sessions",
        "items",
        "results",
        "records",
      ]).map(normalizeSession);
      const existing = sessions.find(
        (session) => session.participant?.id === input.participantId,
      );

      if (existing) return existing;
      throw error;
    }
  },

  createSupportRequest(input: CreateSupportRequestInput) {
    return api
      .post<unknown>("/chat/support", input)
      .then(({ data }) =>
        normalizeSupportRequest(
          unwrapEntity(data, ["request", "session", "ticket"]),
        ),
      );
  },

  getSessions(type?: ChatSessionType, status?: ChatSessionStatus) {
    return api
      .get<unknown>("/chat/sessions", {
        params: { type: type || undefined, status: status || undefined },
      })
      .then(({ data }) =>
        findRows(data, ["sessions", "items", "results", "records"]).map(
          normalizeSession,
        ),
      );
  },

  async getPresence(userIds: string[]) {
    const batches: string[][] = [];
    for (let index = 0; index < userIds.length; index += 100) {
      batches.push(userIds.slice(index, index + 100));
    }
    const responses = await Promise.all(
      batches.map((batch) =>
        api.get<unknown>("/chat/presence", {
          params: { userIds: batch.join(",") },
        }),
      ),
    );
    return Object.fromEntries(
      responses.flatMap(({ data }) =>
        findRows(data, ["users", "presence"]).flatMap((value) => {
          const item = asRecord(value);
          const userId = text(item, ["userId", "id"]);
          return userId ? [[userId, item.isOnline === true] as const] : [];
        }),
      ),
    ) as Record<string, boolean>;
  },

  async findParticipantByEmail(email: string) {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) return null;

    const { data } = await api.get<unknown>("/users/", {
      params: { page: 1, limit: 1000, search: normalizedEmail },
    });
    const match = findRows(data, ["users", "items", "results", "records"])
      .map(asRecord)
      .find(
        (user) =>
          text(user, ["email"]).trim().toLowerCase() === normalizedEmail,
      );

    return match ? normalizeParticipant(match) : null;
  },

  getMessages(sessionId: string, page = 1, limit = 50) {
    return api
      .get<unknown>(`/chat/sessions/${sessionId}/messages`, {
        params: { page, limit },
      })
      .then(({ data }) =>
        findRows(data, ["messages", "items", "results", "records"]).map(
          normalizeChatMessage,
        ),
      );
  },

  // Message creation is the authoritative write. Socket.IO broadcasts the
  // persisted message to the other participants afterward.
  sendMessage(input: SendChatMessageInput) {
    return api
      .post<unknown>("/chat/messages", input)
      .then(({ data }) =>
        normalizeChatMessage(unwrapEntity(data, ["message", "chatMessage"])),
      );
  },

  async getPendingSupport(status: ChatSessionStatus = "PENDING") {
    if (status === "ACTIVE") {
      const { data } = await api.get<unknown>("/chat/sessions", {
        params: { type: "SUPPORT", status },
      });
      return findRows(data, ["sessions", "items", "results", "records"]).map(
        normalizeSupportRequest,
      );
    }

    const requests: SupportRequest[] = [];
    const limit = status === "RESOLVED" ? 100 : 20;
    let page = 1;
    let pages = 1;

    do {
      const { data } = await api.get<unknown>("/chat/support/pending", {
        params: { status, page, limit },
      });
      const result = unwrapRecord(data);
      requests.push(
        ...findRows(result, ["requests", "sessions", "items", "results"])
          .map(normalizeSupportRequest)
          .filter((request) => request.status === status),
      );
      pages = Math.max(
        1,
        numberValue(asRecord(result.pagination), ["pages"], 1),
      );
      page += 1;
    } while (status === "RESOLVED" && page <= pages);

    return requests;
  },

  async acceptSupport(request: SupportRequest) {
    let responseSession: SupportRequest | null = null;
    let duplicateAcceptance = false;

    try {
      const response = await api.patch<unknown>(
        `/chat/support/${request.requestId}/accept`,
      );
      responseSession = normalizeSupportRequest(
        unwrapEntity(response.data, [
          "request",
          "supportRequest",
          "session",
          "chatSession",
        ]),
      );
    } catch (error) {
      if (!isDuplicateConstraintError(error)) throw error;
      duplicateAcceptance = true;
    }

    // Accepting creates/activates the chat session. Reload the active queue so
    // callers receive its session ID rather than reusing the support request ID.
    const { data } = await api.get<unknown>("/chat/sessions", {
      params: { type: "SUPPORT", status: "ACTIVE" },
    });
    const activeRequests = findRows(data, [
      "sessions",
      "items",
      "results",
      "records",
    ]).map(normalizeSupportRequest);
    const accepted = activeRequests.find(
      (candidate) =>
        candidate.requestId === request.requestId ||
        candidate.supportRequestId === request.requestId,
    );

    if (duplicateAcceptance && !accepted) {
      // A duplicate for this exact request is safe to treat as an idempotent
      // acceptance. A constraint blocking a different active request must be
      // corrected in the backend instead of mixing separate support tickets.
      return resolveSupportSession(request).catch(() => {
        throw new Error(
          "The backend prevented this additional support request from being accepted. Its chat-session unique constraint must allow multiple active requests per admin.",
        );
      });
    }

    const candidate = accepted ?? responseSession ?? request;
    return resolveSupportSession({
      ...request,
      ...candidate,
      requestId: request.requestId,
      description: candidate.description || request.description,
      requester: candidate.requester || request.requester,
      sessionCandidates: [
        ...(responseSession?.sessionCandidates ?? []),
        ...(accepted?.sessionCandidates ?? []),
        ...request.sessionCandidates,
      ],
    });
  },

  resolveSupportSession(request: SupportRequest) {
    return resolveSupportSession(request);
  },

  transferSupport(requestId: string, staffId: string) {
    return api.patch(`/chat/support/${requestId}/transfer`, {
      toStaffId: staffId,
    });
  },

  async resolveSupport(request: SupportRequest, resolutionNote: string) {
    // The resolve route looks up ChatRequest.id, not ChatSession.id.
    if (request.status === "ACTIVE" && request.requestId === request.id) {
      throw new Error(
        "This chat is missing its support request ID. Refresh the support page and try again.",
      );
    }
    return api.patch(
      `/chat/support/${encodeURIComponent(request.requestId)}/resolve`,
      { resolutionNote },
    );
  },

  cancelSupport(requestId: string) {
    return api.patch(`/chat/support/${requestId}/cancel`);
  },

  setStaffStatus(input: StaffStatusInput) {
    return api.patch("/chat/staff/status", input);
  },

  getAvailableStaff() {
    return api
      .get<unknown>("/chat/staff/available")
      .then(({ data }) =>
        findRows(data, ["staff", "users", "items", "results"]).map(
          normalizeStaff,
        ),
      );
  },
};
