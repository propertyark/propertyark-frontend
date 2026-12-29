import { createHash } from "node:crypto";

const verificationHash =
  "e2349b97de4044fb671b0f05c9f5c053a7f08915be97f8d76998732c266fe5e4";

export function GET(request: Request) {
  const key = request.headers.get("x-propertyark-sentry-check") ?? "";
  if (
    key.length !== 48 ||
    createHash("sha256").update(key).digest("hex") !== verificationHash
  ) {
    return new Response(null, { status: 404 });
  }

  throw new Error("Sentry production verification PropertyArk 2026-12-29");
}
