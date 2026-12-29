import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import * as Sentry from "@sentry/nextjs";
import {
  getSessionEpoch,
  isSessionEnding,
} from "@/services/auth-session-lifecycle";
import { useAuthStore } from "@/store/auth.store";
import { getBackendApiBaseUrl } from "@/lib/backend-url";

const API_BASE_URL = getBackendApiBaseUrl();
const AUTH_PROXY_BASE_URL = "/api/v1";

function safeApiPath(url: string) {
  try {
    return new URL(url, "https://propertyark.invalid")
      .pathname.split("/")
      .map((part) =>
        part.includes("@") || /^\d+$/.test(part) || /^[0-9a-f-]{16,}$/i.test(part) || part.length > 48
          ? ":id"
          : part,
      )
      .join("/");
  } catch {
    return "unknown";
  }
}

function accessTokenFrom(value: unknown): string | null {
  if (!value || typeof value !== "object") return null;
  const source = value as Record<string, unknown>;
  const token = source.accessToken ?? source.token;
  if (typeof token === "string" && token) return token;
  return accessTokenFrom(source.data) ?? accessTokenFrom(source.result);
}

export const api = axios.create({
  baseURL: API_BASE_URL ?? undefined,
  withCredentials: true, // sends the httpOnly refresh-token cookie
  timeout: 90_000,
});

// Attach access token to every request
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (!API_BASE_URL) {
    throw new Error("The backend API URL is missing or invalid.");
  }
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Requests from one session share a refresh, including its failure. A later
// login must never reuse a refresh started by a previous session.
let refreshFlight: { epoch: number; promise: Promise<string> } | null = null;

function refreshAccessToken(epoch: number) {
  if (refreshFlight?.epoch !== epoch) {
    const promise = axios
      .post(
        `${AUTH_PROXY_BASE_URL}/auth/refresh`,
        {},
        {
          withCredentials: true,
          timeout: 90_000,
        },
      )
      .then(({ data }) => {
        const token = accessTokenFrom(data);
        if (!token) {
          throw new Error(
            "The refresh response did not include an access token.",
          );
        }
        return token;
      })
      .finally(() => {
        if (refreshFlight?.promise === promise) refreshFlight = null;
      });
    refreshFlight = { epoch, promise };
  }
  return refreshFlight.promise;
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (!error.config) return Promise.reject(error);
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // A handled 5xx would otherwise never reach Sentry. Report only safe
    // request metadata: never the body, query string, cookies, or auth header.
    if (error.response && error.response.status >= 500) {
      const request = {
        method: (originalRequest.method ?? "GET").toUpperCase(),
        route: safeApiPath(originalRequest.url ?? ""),
        status: error.response.status,
      };
      Sentry.withScope((scope) => {
        scope.setContext("backend_request", request);
        scope.setTag("backend_status", String(request.status));
        Sentry.captureException(new Error("PropertyArk backend request failed"));
      });
      Sentry.logger.error("PropertyArk backend request failed", request);
    }

    const authState = useAuthStore.getState();
    const requestPath = originalRequest.url ?? "";
    const isPublicAuthRequest = [
      "/auth/login",
      "/auth/reg",
      "/auth/forgot-password",
      "/auth/reset-password",
      "/auth/refresh",
      "/auth/logout",
    ].some((path) => requestPath.includes(path));

    // Login and other public requests can legitimately return 401. Only try to
    // refresh an authenticated session; otherwise preserve the backend error.
    if (
      error.response?.status === 401 &&
      authState.isAuthenticated &&
      Boolean(authState.accessToken) &&
      !isSessionEnding() &&
      !isPublicAuthRequest &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      const sessionEpoch = getSessionEpoch();
      let refreshedAccessToken: string;
      try {
        refreshedAccessToken = await refreshAccessToken(sessionEpoch);
        if (
          getSessionEpoch() !== sessionEpoch ||
          isSessionEnding() ||
          !useAuthStore.getState().isAuthenticated
        ) {
          throw new Error("The authentication session ended during refresh.");
        }
      } catch (refreshError) {
        if (getSessionEpoch() === sessionEpoch) {
          useAuthStore.getState().clearAuth();
          const isAdminRoute = window.location.pathname.startsWith("/admin");
          const loginPath = isAdminRoute ? "/admin/login" : "/login";
          const redirect = `${window.location.pathname}${window.location.search}`;
          window.location.href = `${loginPath}?redirect=${encodeURIComponent(redirect)}`;
        }
        return Promise.reject(refreshError);
      }
      useAuthStore.getState().setAccessToken(refreshedAccessToken);
      originalRequest.headers.Authorization = `Bearer ${refreshedAccessToken}`;
      return api(originalRequest);
    }

    return Promise.reject(error);
  },
);
