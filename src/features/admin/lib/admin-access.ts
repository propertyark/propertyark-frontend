import type { Role } from "@/store/auth.store";

const STAFF_ALLOWED_PATHS = [
  "/admin/users",
  "/admin/properties",
  "/admin/kyc",
  "/admin/support",
  "/admin/notifications",
] as const;

const STAFF_EXACT_PATHS = [
  "/admin/dashboard",
  "/admin/search",
  "/admin/settings",
  "/admin/settings/security",
] as const;

export function getAdminLandingPath(role: Role | null) {
  return role === "staff" || role === "admin"
    ? "/admin/dashboard"
    : "/admin/login";
}

export function canAccessAdminPath(role: Role | null, pathname: string) {
  if (role === "admin") return true;
  if (role !== "staff") return false;

  if (STAFF_EXACT_PATHS.some((path) => pathname === path)) return true;

  return STAFF_ALLOWED_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

export function canAccessAdminNavigationItem(role: Role | null, href: string) {
  return canAccessAdminPath(role, href);
}
