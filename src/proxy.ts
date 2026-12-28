import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const ADMIN_HOST = "admin.propertyark.ng";

function adminResponse(response: NextResponse) {
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return response;
}

export function proxy(request: NextRequest) {
  // The access token is held in client memory, so Proxy cannot reliably decide
  // whether an administrator is authenticated.
  // Every admin route is allowed to render and the shared AdminWorkspace guard
  // keeps unauthenticated visitors inside the admin authentication flow. This
  // automatically covers future /admin pages without maintaining an allow-list.
  const pathname = request.nextUrl.pathname;
  const hostname = (request.headers.get("host") ?? request.nextUrl.hostname)
    .split(":")[0]
    .toLowerCase();

  if (hostname === ADMIN_HOST) {
    if (pathname === "/" || pathname === "/admin") {
      return adminResponse(
        NextResponse.redirect(new URL("/admin/login", request.url)),
      );
    }

    // Let crawlers read the noindex header on admin pages. A robots.txt
    // disallow would prevent them from seeing it.
    if (pathname === "/robots.txt") {
      return adminResponse(
        new NextResponse("User-agent: *\nAllow: /\n", {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        }),
      );
    }

    if (pathname === "/sitemap.xml") {
      return adminResponse(new NextResponse(null, { status: 404 }));
    }

    if (
      pathname.startsWith("/_next/") ||
      pathname.startsWith("/api/") ||
      /\.[^/]+$/.test(pathname)
    ) {
      return adminResponse(NextResponse.next());
    }

    if (!pathname.startsWith("/admin/")) {
      return adminResponse(new NextResponse(null, { status: 404 }));
    }

    return adminResponse(NextResponse.next());
  }

  // Keep the existing admin URL usable until the new domain is verified and
  // this switch is enabled in the Vercel Production environment.
  if (
    process.env.ADMIN_SUBDOMAIN_ENABLED === "true" &&
    (pathname === "/admin" || pathname.startsWith("/admin/"))
  ) {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
