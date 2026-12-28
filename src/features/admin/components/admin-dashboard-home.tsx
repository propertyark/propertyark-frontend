"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import {
  Bell,
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Download,
  Eye,
  HelpCircle,
  House,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  UserRound,
  WalletCards,
} from "lucide-react";
import { Bar, CartesianGrid, ComposedChart, XAxis, YAxis } from "recharts";
import { AdminCreateStaffDialog } from "@/features/admin/components/admin-create-staff-dialog";
import { AdminHeaderSearch } from "@/features/admin/components/admin-header-search";
import { AdminSidebar } from "@/features/admin/components/admin-sidebar";
import { useAdminLogout } from "@/features/admin/hooks/use-admin-logout";
import { AdminStatCard } from "@/features/admin/components/admin-stat-card";
import {
  useAdminDashboard,
  useAdminGrowthHistory,
  useAdminPendingKycRequests,
  useAdminKycStats,
  useAdminUsers,
} from "@/features/admin/hooks/use-admin-dashboard";
import type { AdminGrowthHistory } from "@/features/admin/hooks/use-admin-dashboard";
import {
  useAdminActivities,
  useAdminAllActivities,
} from "@/features/admin/hooks/use-admin-activity";
import { formatActivityTime } from "@/features/admin/lib/admin-activity-display";
import { adminDisplayIdentity } from "@/features/admin/lib/admin-identity";
import { formatAdminNaira } from "@/features/admin/lib/admin-property-display";
import type {
  AdminDashboardData,
  AdminKycRequest,
  AdminKycStats,
  AdminProperty,
  AdminUser,
} from "@/services/admin.service";
import type { AdminActivity } from "@/services/activity.service";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { AdminRoleBadge } from "@/features/admin/components/admin-role-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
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
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useAuthStore } from "@/store/auth.store";
import { useSidebarCollapse } from "@/hooks/use-sidebar-collapse";
import { useAuthSessionReady } from "@/hooks/use-auth-session-ready";
import { cn } from "@/lib/utils";

const chartConfig = {
  users: { label: "User Growth", color: "var(--primary)" },
  listings: { label: "Listings", color: "var(--secondary)" },
  revenue: { label: "Revenue", color: "var(--success)" },
} satisfies ChartConfig;

const userTabClassName =
  "relative min-w-24 rounded-none border-0 px-6 py-4 text-base font-medium text-muted-foreground after:hidden";

const userTabs = [
  { value: "all", label: "All Users" },
  { value: "users", label: "Users" },
  { value: "vendors", label: "Vendors" },
  { value: "admins", label: "Admins" },
] as const;

function AdminDateTime() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const updateTime = () => setNow(new Date());
    const initialUpdate = window.setTimeout(updateTime, 0);
    const interval = window.setInterval(updateTime, 1_000);

    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(interval);
    };
  }, []);

  const date = now
    ? new Intl.DateTimeFormat("en-NG", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Africa/Lagos",
      }).format(now)
    : "Loading current date";
  const time = now
    ? new Intl.DateTimeFormat("en-NG", {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Africa/Lagos",
      }).format(now)
    : "--:--:--";

  return (
    <div className="flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-5">
      <div className="flex items-center gap-2 text-foreground">
        <CalendarDays className="size-4 text-primary" aria-hidden="true" />
        <time dateTime={now?.toISOString()}>{date}</time>
      </div>
      <div className="flex items-center gap-2 text-foreground">
        <Clock3 className="size-4 text-primary" aria-hidden="true" />
        <time dateTime={now?.toISOString()}>{time}</time>
        <span className="text-xs text-muted-foreground">West Africa Time</span>
      </div>
    </div>
  );
}

function transactionAmount(metadata: Record<string, unknown>) {
  const amountKeys = [
    "amountPaid",
    "amount_paid",
    "paymentAmount",
    "payment_amount",
    "totalAmount",
    "total_amount",
    "totalPrice",
    "total_price",
    "amount",
    "value",
  ];
  const queue: unknown[] = [metadata];
  const visited = new Set<object>();

  while (queue.length) {
    const current = queue.shift();
    if (Array.isArray(current)) {
      queue.push(...current);
      continue;
    }
    if (!current || typeof current !== "object" || visited.has(current))
      continue;
    visited.add(current);
    const record = current as Record<string, unknown>;
    for (const key of amountKeys) {
      const value = record[key];
      const amount =
        typeof value === "string"
          ? Number(value.replace(/[^\d.-]/g, ""))
          : Number(value);
      if (value !== null && value !== undefined && Number.isFinite(amount))
        return amount;
    }
    queue.push(...Object.values(record));
  }

  return null;
}

type PlatformTransaction = {
  amount: number;
  createdAt: string;
};

function platformTransactions(activities: AdminActivity[]) {
  const transactions = new Map<string, PlatformTransaction>();

  activities.forEach((activity) => {
    const searchable =
      `${activity.action} ${activity.entityType} ${activity.title} ${activity.description}`.toUpperCase();
    if (
      !/CREDIT|POINT|PAYMENT|PAYSTACK|TRANSACTION|PURCHASE|REFUND|ESCROW/.test(
        searchable,
      )
    )
      return;

    const amount = transactionAmount(activity.metadata);
    if (amount === null || amount <= 0) return;

    // A payment may create several activity events. Count the stable entity
    // once so initialization and completion logs do not inflate the total.
    const key = activity.entityId || activity.id;
    const existing = transactions.get(key);
    if (!existing || amount >= existing.amount) {
      transactions.set(key, { amount, createdAt: activity.createdAt });
    }
  });

  return Array.from(transactions.values());
}

function transactionVolume(activities: AdminActivity[]) {
  return platformTransactions(activities).reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );
}

function DashboardHeader({
  indicatorsEnabled = true,
}: {
  indicatorsEnabled?: boolean;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const role = useAuthStore((state) => state.role);
  const { logout: handleLogout, isLoggingOut } = useAdminLogout();
  const identity = adminDisplayIdentity(user, role);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur sm:px-6">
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
          <AdminSidebar
            onNavigate={() => setMobileOpen(false)}
            indicatorsEnabled={indicatorsEnabled}
          />
        </SheetContent>
      </Sheet>
      <AdminHeaderSearch />
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/notifications" aria-label="Notifications">
            <Bell />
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
              <DropdownMenuItem
                onSelect={() => router.push("/admin/dashboard")}
              >
                <LayoutDashboard />
                Dashboard
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => router.push("#users")}>
                <UserRound />
                User management
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => router.push("/admin/settings")}>
                <Settings />
                System settings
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

function OverviewCards({
  stats,
  totalTransactionVolume,
  transactionLoading,
}: {
  stats?: AdminDashboardData["dashboardStats"];
  totalTransactionVolume: number;
  transactionLoading?: boolean;
}) {
  const cards = [
    {
      label: "Total Users",
      value: stats?.totalUsers,
      note: "All registered accounts",
      icon: Users,
      href: "/admin/users",
    },
    {
      label: "Active Vendors",
      value: stats?.activeVendors,
      note: "Verified property providers",
      icon: Building2,
      href: "/admin/users?role=vendor&verification=verified",
    },
    {
      label: "Total Properties",
      value: stats?.totalProperties,
      note: "Active property listings",
      icon: Building2,
      href: "/admin/properties?status=ACTIVE",
    },
    {
      label: "Transaction Volume",
      value: transactionLoading
        ? "—"
        : new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: "NGN",
            maximumFractionDigits: 0,
          }).format(totalTransactionVolume),
      note: "Total recorded platform transaction value",
      icon: WalletCards,
      href: "/admin/transactions",
    },
    {
      label: "Pending Reviews",
      value: stats?.pendingReviews,
      note: "Requires admin attention",
      icon: ShieldCheck,
      href: "/admin/properties?status=PENDING",
    },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {cards.map(({ label, value, note, icon, href }, index) => (
        <AdminStatCard
          key={label}
          label={label}
          value={value ?? "—"}
          note={note}
          icon={icon}
          href={href}
          tone={index === 4 ? "destructive" : "primary"}
        />
      ))}
    </div>
  );
}

function DashboardContentSkeleton() {
  return (
    <div className="mt-5 space-y-5" aria-label="Loading dashboard data">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Card key={index} className="py-0">
            <CardContent className="space-y-4 p-5">
              <Skeleton className="size-10 rounded-lg" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-28" />
              <Skeleton className="h-3 w-36" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(280px,0.95fr)]">
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <Skeleton className="h-7 w-44" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-72 w-full" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-7 w-52" />
            </CardHeader>
            <CardContent className="space-y-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-14 w-full" />
              ))}
            </CardContent>
          </Card>
        </div>
        <div className="space-y-5">
          {Array.from({ length: 2 }).map((_, index) => (
            <Card key={index}>
              <CardHeader>
                <Skeleton className="h-7 w-40" />
              </CardHeader>
              <CardContent className="space-y-3">
                {Array.from({ length: 4 }).map((__, row) => (
                  <Skeleton key={row} className="h-12 w-full" />
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <Card>
        <CardHeader>
          <Skeleton className="h-7 w-36" />
        </CardHeader>
        <CardContent className="space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-14 w-full" />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function GrowthChart({
  data,
  history,
  activities,
}: {
  data?: AdminDashboardData["growthRevenue"];
  history?: AdminGrowthHistory;
  activities?: AdminActivity[];
}) {
  const [period, setPeriod] = useState<"day" | "month" | "year">("month");
  const now = new Date();
  const bucketDates = Array.from(
    { length: period === "day" ? 7 : period === "month" ? 12 : 5 },
    (_, index) => {
      const date = new Date(now);
      if (period === "day") date.setDate(now.getDate() - (6 - index));
      if (period === "month") {
        date.setDate(1);
        date.setMonth(now.getMonth() - (11 - index));
      }
      if (period === "year") {
        date.setMonth(0, 1);
        date.setFullYear(now.getFullYear() - (4 - index));
      }
      return date;
    },
  );
  const keyFor = (value: string | Date) => {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return period === "year"
      ? String(year)
      : period === "month"
        ? `${year}-${month}`
        : `${year}-${month}-${day}`;
  };
  const chartData = bucketDates.map((date) => ({
    date: keyFor(date),
    label:
      period === "year"
        ? String(date.getFullYear())
        : new Intl.DateTimeFormat("en", {
            ...(period === "day"
              ? { weekday: "short", day: "numeric" }
              : { month: "short", year: "2-digit" }),
          }).format(date),
    users: 0,
    listings: 0,
    revenue: 0,
  }));
  const buckets = new Map(chartData.map((point) => [point.date, point]));

  history?.users.forEach((user) => {
    const point = buckets.get(keyFor(user.createdAt));
    if (point) point.users += 1;
  });
  history?.properties.forEach((property) => {
    const point = buckets.get(keyFor(property.createdAt));
    if (point) point.listings += 1;
  });
  if (!history) {
    data?.userGrowth.forEach((item) => {
      const point = buckets.get(keyFor(item.date));
      if (point) {
        point.users += item.newUsers ?? 0;
        point.revenue += item.revenue ?? 0;
      }
    });
    data?.listingGrowth.forEach((item) => {
      const point = buckets.get(keyFor(item.date));
      if (point) {
        point.listings += item.newListings ?? 0;
        point.revenue += item.revenue ?? 0;
      }
    });
  }

  if (activities) {
    chartData.forEach((point) => {
      point.revenue = 0;
    });
    platformTransactions(activities).forEach((transaction) => {
      const point = buckets.get(keyFor(transaction.createdAt));
      if (point) point.revenue += transaction.amount;
    });
  }

  return (
    <Card className="min-w-0 bg-card py-0">
      <CardHeader className="border-b py-5">
        <CardTitle className="text-xl">Growth & Revenue</CardTitle>
        <CardDescription className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {Object.entries(chartConfig).map(([key, item]) => (
            <span
              key={key}
              className="inline-flex items-center gap-2 text-xs font-medium text-foreground"
            >
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </span>
          ))}
        </CardDescription>
        <CardAction>
          <ToggleGroup
            type="single"
            value={period}
            onValueChange={(value) => {
              if (value === "day" || value === "month" || value === "year")
                setPeriod(value);
            }}
            size="sm"
          >
            <ToggleGroupItem value="day" className="min-w-14">
              Day
            </ToggleGroupItem>
            <ToggleGroupItem value="month" className="min-w-16">
              Month
            </ToggleGroupItem>
            <ToggleGroupItem value="year" className="min-w-14">
              Year
            </ToggleGroupItem>
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent className="pt-5">
        <ChartContainer
          config={chartConfig}
          className="h-72 w-full aspect-auto"
        >
          <ComposedChart
            data={chartData}
            accessibilityLayer
            barCategoryGap="28%"
            barGap={4}
          >
            <CartesianGrid vertical={false} strokeDasharray="4 4" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
            />
            <YAxis
              yAxisId="activity"
              tickLine={false}
              axisLine={false}
              width={34}
              allowDecimals={false}
            />
            <YAxis
              yAxisId="revenue"
              orientation="right"
              tickLine={false}
              axisLine={false}
              width={48}
              tickFormatter={(value) =>
                new Intl.NumberFormat("en", {
                  notation: "compact",
                  maximumFractionDigits: 1,
                }).format(value)
              }
            />
            <ChartTooltip
              cursor={{ fill: "var(--surface)" }}
              content={<ChartTooltipContent />}
            />
            <Bar
              dataKey="users"
              yAxisId="activity"
              fill="var(--color-users)"
              radius={[6, 6, 0, 0]}
              maxBarSize={28}
            />
            <Bar
              dataKey="listings"
              yAxisId="activity"
              fill="var(--color-listings)"
              radius={[6, 6, 0, 0]}
              maxBarSize={28}
            />
            <Bar
              dataKey="revenue"
              yAxisId="revenue"
              fill="var(--color-revenue)"
              radius={[6, 6, 0, 0]}
              maxBarSize={28}
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

function ActivitiesCard({
  activities,
  loading,
}: {
  activities: AdminActivity[];
  loading: boolean;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((item) => (
              <Skeleton key={item} className="h-12 w-full" />
            ))}
          </div>
        ) : activities.length ? (
          <ol className="flex flex-col gap-5">
            {activities.slice(0, 4).map((item, index) => (
              <li key={item.id} className="relative flex gap-3">
                <Avatar className="size-9">
                  <AvatarFallback className="bg-primary/10 text-xs text-primary">
                    {item.actor.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("") || "SY"}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-5">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatActivityTime(item.createdAt)} · {item.entityType}
                  </p>
                </div>
                {index < Math.min(activities.length, 4) - 1 && (
                  <span className="absolute left-[18px] top-10 h-4 w-px bg-border" />
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-muted-foreground">
            No platform activities have been recorded yet.
          </p>
        )}
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full" asChild>
          <Link href="/admin/activity">View All Activity</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

function PropertiesTable({
  properties = [],
}: {
  properties?: AdminProperty[];
}) {
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const pages = Math.max(1, Math.ceil(properties.length / pageSize));
  const currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * pageSize;
  const rows = properties.slice(start, start + pageSize);
  return (
    <Card id="properties" className="min-w-0 gap-0 overflow-hidden py-0">
      <CardHeader className="border-b py-5">
        <CardTitle className="text-xl">Property Management</CardTitle>
        <CardAction>
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/properties">View All Listings</Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="p-0">
        <Table className="min-w-[580px] table-fixed">
          <TableHeader className="bg-primary/5">
            <TableRow>
              <TableHead className="h-12 w-[30%] pl-5 2xl:w-[23%]">
                Listing name
              </TableHead>
              <TableHead className="hidden w-[14%] 2xl:table-cell">
                Vendor
              </TableHead>
              <TableHead className="w-[22%] 2xl:w-[18%]">Location</TableHead>
              <TableHead className="w-[19%] 2xl:w-[18%]">Price</TableHead>
              <TableHead className="w-[15%] 2xl:w-[14%]">Status</TableHead>
              <TableHead className="w-[14%] pr-5 text-right 2xl:w-[13%]">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((property) => {
              const status = (
                property.listingStatus || "PENDING"
              ).toUpperCase();
              const pending = status === "PENDING";
              const price = property.priceDisplay?.amount
                ? formatAdminNaira(property.priceDisplay.amount)
                : (property.priceDisplay?.display ?? "—");
              return (
                <TableRow key={property.id} className="h-[68px]">
                  <TableCell className="max-w-0 whitespace-normal pl-5">
                    <p
                      className="line-clamp-2 break-words font-semibold leading-5"
                      title={property.name}
                    >
                      {property.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted-foreground 2xl:hidden">
                      {property.vendor?.fullName || "Unknown vendor"}
                    </p>
                  </TableCell>
                  <TableCell className="hidden max-w-36 whitespace-normal 2xl:table-cell">
                    {property.vendor?.fullName || "—"}
                  </TableCell>
                  <TableCell className="max-w-44 whitespace-normal">
                    {[property.city, property.state]
                      .filter(Boolean)
                      .join(", ") || property.address}
                  </TableCell>
                  <TableCell className="font-medium">{price}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        status === "ACTIVE"
                          ? "success"
                          : status === "REJECTED"
                            ? "destructive"
                            : "outline"
                      }
                      className={cn(
                        "capitalize",
                        pending &&
                          "border-warning/20 bg-warning/10 text-warning",
                      )}
                    >
                      {status.replaceAll("_", " ").toLowerCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="pr-5 text-right">
                    <Button size="sm" className="px-2 2xl:px-3" asChild>
                      <Link
                        href={`/admin/properties/${property.id}`}
                        prefetch={false}
                        aria-label={`${pending ? "Review" : "View"} ${property.name}`}
                      >
                        <Eye data-icon="inline-start" className="2xl:hidden" />
                        <span className="hidden 2xl:inline">
                          {pending ? "Review" : "View"}
                        </span>
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="flex-wrap justify-between gap-3 border-t bg-surface/50 py-4 text-xs text-muted-foreground">
        <span>
          Showing {rows.length ? start + 1 : 0} to {start + rows.length} of{" "}
          {properties.length} entries
        </span>
        {pages > 1 && (
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Previous property page"
                  disabled={currentPage === 1}
                  onClick={() => setPage(currentPage - 1)}
                >
                  <ChevronLeft />
                </Button>
              </PaginationItem>
              {Array.from({ length: pages }, (_, index) => index + 1).map(
                (pageNumber) => (
                  <PaginationItem key={pageNumber}>
                    <Button
                      variant={currentPage === pageNumber ? "outline" : "ghost"}
                      size="icon-sm"
                      aria-label={`Property page ${pageNumber}`}
                      aria-current={
                        currentPage === pageNumber ? "page" : undefined
                      }
                      onClick={() => setPage(pageNumber)}
                    >
                      {pageNumber}
                    </Button>
                  </PaginationItem>
                ),
              )}
              <PaginationItem>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Next property page"
                  disabled={currentPage === pages}
                  onClick={() => setPage(currentPage + 1)}
                >
                  <ChevronRight />
                </Button>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </CardFooter>
    </Card>
  );
}

function VerificationCard({
  stats,
  requests,
  loading,
}: {
  stats?: AdminKycStats;
  requests: AdminKycRequest[];
  loading: boolean;
}) {
  return (
    <Card id="kyc">
      <CardHeader>
        <CardTitle>KYC & Verification</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border p-4 text-center">
            <p className="text-2xl font-semibold text-primary">
              {loading ? "—" : (stats?.pending ?? 0).toLocaleString()}
            </p>
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Pending
            </p>
          </div>
          <div className="rounded-lg border p-4 text-center">
            <p className="text-2xl font-semibold text-success">
              {loading ? "—" : (stats?.verified ?? 0).toLocaleString()}
            </p>
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Approved
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {requests.slice(0, 3).map((request) => (
            <Link
              key={request.id}
              href={`/admin/users/${request.userId}`}
              className="flex items-center gap-3 rounded-lg border p-3 text-left hover:bg-accent"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <UserRound className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  {request.fullName}
                </span>
                <span className="block text-xs text-muted-foreground">
                  Awaiting verification
                </span>
              </span>
              <ChevronRight className="size-4 text-muted-foreground" />
            </Link>
          ))}
          {!loading && requests.length === 0 && (
            <p className="text-sm text-muted-foreground">
              There are no pending verification submissions.
            </p>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full" asChild>
          <Link href="/admin/kyc">View All Verifications</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

function TransactionSummaryCard({
  activities,
  loading = false,
}: {
  activities: AdminActivity[];
  loading?: boolean;
}) {
  const transactions = platformTransactions(activities);
  const total = transactions.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );
  const money = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  });

  return (
    <Card className="border-primary bg-primary text-primary-foreground">
      <CardHeader>
        <CardTitle>Transactions</CardTitle>
        <CardDescription className="text-primary-foreground/70">
          Total platform transaction volume
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold">
          {loading ? "—" : money.format(total)}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-6 border-t border-primary-foreground/20 pt-5">
          <div>
            <p className="text-xs text-primary-foreground/65">Transactions</p>
            <p className="text-xl font-semibold">
              {loading ? "—" : transactions.length.toLocaleString("en-NG")}
            </p>
          </div>
          <div>
            <p className="text-xs text-primary-foreground/65">Currency</p>
            <p className="text-xl font-semibold">NGN</p>
          </div>
        </div>
        <Button
          variant="secondary"
          className="mt-6 w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          asChild
        >
          <Link href="/admin/transactions">View Transactions</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function UsersTable({
  users,
  page,
  pages,
  total,
  onPageChange,
  loading = false,
}: {
  users: AdminUser[];
  page: number;
  pages: number;
  total: number;
  onPageChange: (page: number) => void;
  loading?: boolean;
}) {
  const [filter, setFilter] = useState("all");
  const filtered =
    filter === "all"
      ? users
      : users.filter(
          (user) => user.role.toLowerCase() === filter.replace(/s$/, ""),
        );
  return (
    <Card id="users" className="overflow-hidden py-0">
      <CardHeader className="border-b py-5">
        <CardTitle className="text-xl">User Management</CardTitle>
        <CardAction className="-mb-5">
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList variant="line" className="h-auto gap-2">
              {userTabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className={cn(
                    userTabClassName,
                    filter === tab.value && "font-semibold text-primary",
                  )}
                >
                  <span>{tab.label}</span>
                  {filter === tab.value && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0 h-[3px] bg-primary"
                    />
                  )}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="h-12 pl-5">User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Joined date</TableHead>
              <TableHead className="pr-5 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <TableRow key={`user-loading-${index}`} className="h-[72px]">
                    <TableCell className="pl-5">
                      <div className="flex items-center gap-3">
                        <Skeleton className="size-10 rounded-full" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-3 w-44" />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-6 w-16 rounded-full" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-20" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                    <TableCell className="pr-5">
                      <Skeleton className="ml-auto h-8 w-24" />
                    </TableCell>
                  </TableRow>
                ))
              : filtered.map((user) => {
                  const verified = user.isVerified;
                  const isVendor = user.role.toUpperCase() === "VENDOR";
                  const initials = user.fullName
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("");
                  return (
                    <TableRow key={user.id} className="h-[72px]">
                      <TableCell className="pl-5">
                        <div className="flex items-center gap-3">
                          <Avatar className="size-10">
                            <AvatarFallback className="bg-primary/10 text-xs text-primary">
                              {initials}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{user.fullName}</p>
                            <p className="text-xs text-muted-foreground">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <AdminRoleBadge role={user.role} />
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "text-sm font-medium text-warning",
                            verified && "text-success",
                          )}
                        >
                          ● {verified ? "Verified" : "In Review"}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Intl.DateTimeFormat("en", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        }).format(new Date(user.createdAt))}
                      </TableCell>
                      <TableCell className="pr-5 text-right">
                        <Button size="sm" asChild>
                          <Link href={`/admin/users/${user.id}`}>
                            {isVendor ? "View Vendor" : "View User"}
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="justify-between bg-surface/50 py-4 text-xs text-muted-foreground">
        <span>
          {loading
            ? "Loading users…"
            : `Showing ${users.length ? (page - 1) * 4 + 1 : 0} to ${Math.min(page * 4, total)} of ${total} entries`}
        </span>
        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <Button
                variant="ghost"
                size="icon-sm"
                disabled={loading || page <= 1}
                onClick={() => onPageChange(page - 1)}
              >
                <ChevronLeft />
              </Button>
            </PaginationItem>
            {Array.from(
              { length: Math.min(pages, 3) },
              (_, index) => index + 1,
            ).map((number) => (
              <PaginationItem key={number}>
                <Button
                  variant={number === page ? "default" : "ghost"}
                  size="icon-sm"
                  disabled={loading}
                  onClick={() => onPageChange(number)}
                >
                  {number}
                </Button>
              </PaginationItem>
            ))}
            <PaginationItem>
              <Button
                variant="ghost"
                size="icon-sm"
                disabled={loading || page >= pages}
                onClick={() => onPageChange(page + 1)}
              >
                <ChevronRight />
              </Button>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardFooter>
    </Card>
  );
}

export function AdminDashboardHome() {
  const router = useRouter();
  const ready = useAuthSessionReady();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const role = useAuthStore((state) => state.role);
  const user = useAuthStore((state) => state.user);
  const identity = adminDisplayIdentity(user, role);
  const [usersPage, setUsersPage] = useState(1);
  const [sidebarCollapsed, setSidebarCollapsed] = useSidebarCollapse(
    "propertyark-admin-sidebar-collapsed",
  );
  const dashboard = useAdminDashboard();
  const overviewReady = dashboard.isSuccess;
  const [loadAnalytics, setLoadAnalytics] = useState(false);
  const growthHistory = useAdminGrowthHistory(loadAnalytics);
  const transactionActivitiesQuery = useAdminAllActivities(
    "ALL",
    loadAnalytics,
  );
  const adminUsers = useAdminUsers(usersPage, 4, overviewReady);
  const activities = useAdminActivities(1, 8, "ALL", overviewReady);
  const kycStats = useAdminKycStats(overviewReady);
  const kycRequests = useAdminPendingKycRequests(3, overviewReady);
  const transactionActivities = useMemo(
    () => transactionActivitiesQuery.data ?? [],
    [transactionActivitiesQuery.data],
  );
  const totalTransactionVolume = useMemo(
    () => transactionVolume(transactionActivities),
    [transactionActivities],
  );
  // The overview endpoint is enough to paint the dashboard. Secondary
  // analytics and tables render their own loading states instead of blocking
  // the entire page behind the slowest request.
  const initialDataLoading = dashboard.isPending;
  const backgroundDataFetched =
    growthHistory.isFetched && transactionActivitiesQuery.isFetched;

  useEffect(() => {
    if (!overviewReady) return;
    const timeout = window.setTimeout(() => setLoadAnalytics(true), 250);
    return () => window.clearTimeout(timeout);
  }, [overviewReady]);

  useEffect(() => {
    if (
      ready &&
      (!isAuthenticated ||
        !accessToken ||
        (role !== "admin" && role !== "staff"))
    )
      router.replace("/admin/login");
  }, [accessToken, isAuthenticated, ready, role, router]);
  if (
    !ready ||
    !isAuthenticated ||
    !accessToken ||
    (role !== "admin" && role !== "staff")
  )
    return (
      <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-5 px-6 py-10">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-52 w-full" />
      </main>
    );

  return (
    <div
      className={cn(
        "min-h-screen bg-background transition-[padding] duration-200",
        sidebarCollapsed ? "lg:pl-20" : "lg:pl-64",
      )}
    >
      <div
        className={cn(
          "fixed inset-y-0 left-0 hidden transition-[width] duration-200 lg:block",
          sidebarCollapsed ? "w-20" : "w-64",
        )}
      >
        <AdminSidebar
          collapsed={sidebarCollapsed}
          onCollapsedChange={setSidebarCollapsed}
          indicatorsEnabled={backgroundDataFetched}
        />
      </div>
      <DashboardHeader indicatorsEnabled={backgroundDataFetched} />
      <main className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-7">
        <section aria-labelledby="admin-welcome-heading">
          <Card className="relative gap-0 overflow-hidden border-primary/15 bg-linear-to-br from-card via-card to-primary/10 py-0 shadow-sm ring-primary/10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 size-64 rounded-full bg-primary/10 blur-3xl"
            />
            <CardHeader className="relative gap-3 p-5 pb-3 sm:p-6 sm:pb-4 lg:p-7 lg:pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  <Sparkles aria-hidden="true" />
                  Platform Overview
                </Badge>
                {!dashboard.isPending && dashboard.isFetching && (
                  <Badge variant="outline">Syncing</Badge>
                )}
              </div>
              <CardTitle>
                <h1
                  id="admin-welcome-heading"
                  className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl"
                >
                  Welcome back, {identity.name}
                </h1>
              </CardTitle>
              <CardDescription className="max-w-2xl text-sm sm:text-base">
                Here&apos;s what&apos;s happening across PropertyArk today.
                Monitor activity, review pending items, and keep the platform
                moving.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative flex flex-col gap-5 p-5 pt-0 sm:p-6 sm:pt-0 lg:flex-row lg:items-end lg:justify-between lg:p-7 lg:pt-0">
              <AdminDateTime />
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <Button variant="outline" size="lg">
                  <Download data-icon="inline-start" />
                  Generate Report
                </Button>
                <AdminCreateStaffDialog buttonSize="lg" />
              </div>
            </CardContent>
          </Card>
        </section>
        {/* <section className="mt-6 grid gap-3 lg:grid-cols-2">
          <div className="flex items-center gap-3 rounded-lg border border-destructive/25 bg-destructive/10 p-4 text-sm text-destructive">
            <CircleAlert className="shrink-0" />
            <p className="flex-1">
              Security Alert: Multiple failed logins detected from unrecognized
              IP in Ikeja.
            </p>
            <Button variant="link" size="sm" className="text-destructive">
              Details
            </Button>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/10 p-4 text-sm text-primary">
            <Bell className="shrink-0" />
            <p className="flex-1">
              Platform Alert:{" "}
              {dashboard.data?.dashboardStats.pendingReviews ?? 0} listings
              require immediate review.
            </p>
            <Button variant="link" size="sm">
              Review now
            </Button>
          </div>
        </section> */}
        {initialDataLoading ? (
          <DashboardContentSkeleton />
        ) : (
          <>
            <section className="mt-5">
              <OverviewCards
                stats={dashboard.data?.dashboardStats}
                totalTransactionVolume={totalTransactionVolume}
                transactionLoading={transactionActivitiesQuery.isPending}
              />
            </section>
            <section className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(280px,0.95fr)]">
              <div className="flex min-w-0 flex-col gap-5 self-start">
                <GrowthChart
                  data={dashboard.data?.growthRevenue}
                  history={growthHistory.data}
                  activities={transactionActivitiesQuery.data}
                />
                <PropertiesTable properties={dashboard.data?.properties} />
              </div>
              <aside className="flex h-full flex-col gap-5">
                <ActivitiesCard
                  activities={activities.data?.activities ?? []}
                  loading={activities.isLoading}
                />
                <VerificationCard
                  stats={kycStats.data}
                  requests={kycRequests.data ?? []}
                  loading={kycStats.isLoading || kycRequests.isLoading}
                />
                <TransactionSummaryCard
                  activities={transactionActivities}
                  loading={transactionActivitiesQuery.isPending}
                />
              </aside>
            </section>
            <section className="mt-5">
              <UsersTable
                users={adminUsers.data?.users ?? []}
                page={adminUsers.data?.pagination.page ?? usersPage}
                pages={adminUsers.data?.pagination.pages ?? 1}
                total={adminUsers.data?.pagination.total ?? 0}
                onPageChange={setUsersPage}
                loading={adminUsers.isPending}
              />
            </section>
          </>
        )}
      </main>
    </div>
  );
}
