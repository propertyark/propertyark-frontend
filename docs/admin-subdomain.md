# Admin subdomain rollout

The admin dashboard remains in this Next.js project. Its public address will be
`https://admin.propertyark.ng`, with `/` redirecting to `/admin/login`.

1. Deploy the frontend routing changes first. Keep `ADMIN_SUBDOMAIN_ENABLED`
   unset during this step so `www.propertyark.ng/admin/login` remains available.
2. In the existing Vercel project, open **Settings → Domains** and add
   `admin.propertyark.ng` to Production. Do not configure a domain redirect to
   `www.propertyark.ng`.
3. In HostAfrica DNS Management for `propertyark.ng`, add the `admin` CNAME
   using the exact target Vercel displays. Do not change the existing MX, SPF,
   DKIM, or other mail records.
4. Wait for Vercel to show a valid domain configuration and certificate. Check
   that `https://admin.propertyark.ng` opens the admin login and that admin
   sign-in, API requests, and refresh work. If browser requests fail with CORS,
   the backend must allow `https://admin.propertyark.ng` as an origin.
5. Set `ADMIN_SUBDOMAIN_ENABLED=true` for **Production** in Vercel and redeploy.
   Verify that `www.propertyark.ng/admin/login` now returns 404. Do not enable
   this switch before the new hostname works.

The admin host sends `X-Robots-Tag: noindex, nofollow, noarchive` for its
responses. Its `robots.txt` allows crawling so search engines can read that
header. Authentication and role checks remain required for dashboard access.
