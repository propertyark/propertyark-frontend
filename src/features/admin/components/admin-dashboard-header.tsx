"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import {
  Bell,
  ChevronDown,
  HelpCircle,
  House,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  UserRound,
} from "lucide-react";
import { AdminSidebar } from "@/features/admin/components/admin-sidebar";
import { AdminHeaderSearch } from "@/features/admin/components/admin-header-search";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { adminDisplayIdentity } from "@/features/admin/lib/admin-identity";
import { useAdminNotificationIndicators } from "@/features/admin/hooks/use-admin-notification-indicators";
import { useAdminLogout } from "@/features/admin/hooks/use-admin-logout";
import { useAuthStore } from "@/store/auth.store";

export function AdminDashboardHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const role = useAuthStore((state) => state.role);
  const { logout: handleLogout, isLoggingOut } = useAdminLogout();
  const identity = adminDisplayIdentity(user, role);
  const { notificationTotal } = useAdminNotificationIndicators();
  const isAdmin = role === "admin";

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur sm:px-6 print:hidden">
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Open admin navigation"
          >
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="left"
          className="h-dvh w-72 overflow-hidden border-0 p-0"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Admin navigation</SheetTitle>
          </SheetHeader>
          <AdminSidebar onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <AdminHeaderSearch />

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <Button variant="ghost" size="icon" asChild>
          <Link
            href="/admin/notifications"
            className="relative"
            aria-label={
              notificationTotal
                ? `${notificationTotal} notifications require attention`
                : "Notifications"
            }
          >
            <Bell />
            {notificationTotal > 0 && (
              <Badge
                className="absolute right-1 top-1 size-2 p-0"
                aria-hidden="true"
              />
            )}
          </Link>
        </Button>
        <Button variant="ghost" size="icon" asChild>
          <Link href={`${SITE_URL}/faq`} aria-label="Help Center">
            <HelpCircle />
          </Link>
        </Button>
        <div className="mx-2 hidden h-8 w-px bg-border sm:block" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Open administrator menu"
              className="group flex items-center gap-2 rounded-full p-1 pr-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Avatar className="size-9">
                <AvatarImage
                  src={user?.avatarUrl ?? undefined}
                  alt={identity.name}
                />
                <AvatarFallback>{identity.initials}</AvatarFallback>
              </Avatar>
              <ChevronDown className="hidden size-4 transition-transform group-data-[state=open]:rotate-180 sm:block" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={8} className="w-64">
            <DropdownMenuLabel className="p-3">
              <span className="block truncate text-sm font-semibold text-foreground">
                {identity.name}
              </span>
              <span className="mt-0.5 block truncate font-normal text-muted-foreground">
                {user?.email || "PropertyArk administrator"}
              </span>
              <Badge variant="secondary" className="mt-2 capitalize">
                {identity.roleLabel}
              </Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onSelect={() => router.push("/admin/settings")}>
                <UserRound />
                My profile
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => window.location.assign(SITE_URL)}
              >
                <House />
                Go to Home
              </DropdownMenuItem>
              {isAdmin && (
                <>
                  <DropdownMenuItem
                    onSelect={() => router.push("/admin/dashboard")}
                  >
                    <LayoutDashboard />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => router.push("/admin/settings")}
                  >
                    <Settings />
                    System settings
                  </DropdownMenuItem>
                </>
              )}
              <DropdownMenuItem onSelect={() => router.push("/admin/users")}>
                <UserRound />
                User management
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                variant="destructive"
                disabled={isLoggingOut}
                onSelect={() => void handleLogout()}
              >
                <LogOut />
                Log out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
