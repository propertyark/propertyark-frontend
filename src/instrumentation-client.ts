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
  integrations: [Sentry.replayIntegration()],
  // Keep Replay limited to error sessions. Its default privacy settings mask
  // text and inputs and block media, including property and profile images.
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: process.env.NODE_ENV === "production" ? 0.25 : 1,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
