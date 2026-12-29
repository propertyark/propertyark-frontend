# Sentry monitoring

The frontend sends browser and Next.js server errors to the `propertyark-frontend`
project in the `property-ark` Sentry organization. Handled backend HTTP 5xx
responses are also reported with the request method, sanitized path, and status.
Request bodies, query strings, cookies, and authorization headers are not added
to these custom events.

## Production setup

1. In the existing Vercel project, set `NEXT_PUBLIC_SENTRY_DSN` for Production
   to the DSN from **Sentry → Project Settings → Client Keys (DSN)**.
2. Create a Sentry organization auth token for source map uploads. Store it as
   `SENTRY_AUTH_TOKEN` in Vercel's Production environment. Never put it in a
   `NEXT_PUBLIC_` variable or commit it. Source maps upload during `next build`.
3. Deploy the frontend and trigger a controlled error in the deployed app.
   Confirm its issue appears in Sentry with a readable source line and the
   `production` environment before relying on alerts.

Sentry's default issue alert emails active members for new or existing high
priority issues. Review notification preferences in Sentry if those emails do
not arrive.

Tracing samples every local request and 10% of production requests. Browser
Replay records no random sessions and samples 25% of sessions with an error.
Replay keeps Sentry's default text/input masking and media blocking. The SDK
does not collect inferred user identity, headers, cookies, query strings, or
request bodies. Server console logging sends errors only; handled backend 5xx
logs use sanitized request metadata.

The frontend can report a failed backend request, but diagnosing its server-side
cause will require Sentry in the current backend codebase or backend logs.
