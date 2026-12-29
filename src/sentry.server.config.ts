import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  enabled: Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN),
  dataCollection: {
    userInfo: false,
    httpHeaders: false,
    cookies: false,
    urlQueryParams: false,
    httpBodies: [],
    hostName: false,
  },
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1,
  // Capture server error logs. Avoid forwarding informational logs that can
  // include account or property details.
  integrations: [Sentry.consoleLoggingIntegration({ levels: ["error"] })],
  _experiments: { agentSetupComplete: true },
});
