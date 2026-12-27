"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Building2, Search, UserRound } from "lucide-react";
import { AdminWorkspace } from "@/features/admin/components/admin-workspace";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { adminService } from "@/services/admin.service";

const resultLimit = 8;

export function AdminSearchResultsPage({ query }: { query: string }) {
  const search = query.trim().slice(0, 120);
  const normalizedSearch = search.toLocaleLowerCase();
  const usersQuery = useQuery({
    queryKey: ["admin", "search", "users"],
    queryFn: adminService.getAllUsers,
    enabled: Boolean(search),
    staleTime: 60_000,
  });
  const propertiesQuery = useQuery({
    queryKey: ["admin", "search", "properties"],
    queryFn: () =>
      adminService.getPropertyManagementByLatestUpdate({
        page: 1,
        limit: 100_000,
        status: "ALL",
      }),
    enabled: Boolean(search),
    staleTime: 60_000,
  });

  const users = useMemo(
    () =>
      (usersQuery.data ?? []).filter((user) =>
        [user.id, user.fullName, user.email, user.phone, user.role]
          .filter(Boolean)
          .some((value) =>
            value?.toLocaleLowerCase().includes(normalizedSearch),
          ),
      ),
    [usersQuery.data, normalizedSearch],
  );
  const properties = useMemo(
    () =>
      (propertiesQuery.data?.properties ?? []).filter((property) =>
        [
          property.id,
          property.name,
          property.address,
          property.city,
          property.state,
          property.type,
          property.listingType,
          property.vendor?.fullName,
          property.vendor?.email,
        ]
          .filter(Boolean)
          .some((value) =>
            value?.toLocaleLowerCase().includes(normalizedSearch),
          ),
      ),
    [propertiesQuery.data?.properties, normalizedSearch],
  );

  const usersHref = `/admin/users?search=${encodeURIComponent(search)}`;
  const propertiesHref = `/admin/properties?search=${encodeURIComponent(search)}`;

  return (
    <AdminWorkspace>
      <main className="mx-auto max-w-[1400px] space-y-6 p-4 sm:p-6 lg:p-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Search</h1>
          <p className="mt-1 text-muted-foreground">
            {search
              ? `Results for “${search}” across accounts and properties.`
              : "Enter a name, email, property, or area in the header search."}
          </p>
        </div>

        {search && (
          <div className="grid gap-5 lg:grid-cols-2">
            <Card className="gap-0 overflow-hidden py-0">
              <CardHeader className="flex flex-row items-center justify-between gap-3 border-b py-5">
                <CardTitle className="flex items-center gap-2">
                  <UserRound className="size-5 text-primary" /> Users and
                  vendors
                  {!usersQuery.isLoading && !usersQuery.isError && (
                    <Badge variant="secondary">{users.length}</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {usersQuery.isLoading ? (
                  <LoadingResults />
                ) : usersQuery.isError ? (
                  <ErrorResults
                    label="Accounts"
                    onRetry={() => usersQuery.refetch()}
                  />
                ) : users.length ? (
                  users.slice(0, resultLimit).map((user) => (
                    <Link
                      key={user.id}
                      href={`/admin/users/${encodeURIComponent(user.id)}`}
                      className="flex items-center justify-between gap-3 border-b px-5 py-4 transition-colors last:border-b-0 hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-medium">
                          {user.fullName}
                        </span>
                        <span className="block truncate text-sm text-muted-foreground">
                          {user.email} · {user.role}
                        </span>
                      </span>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                    </Link>
                  ))
                ) : (
                  <NoResults label="accounts" />
                )}
              </CardContent>
              {!usersQuery.isError && users.length > resultLimit && (
                <div className="border-t p-3 text-right">
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={usersHref}>
                      View all accounts <ArrowRight />
                    </Link>
                  </Button>
                </div>
              )}
            </Card>

            <Card className="gap-0 overflow-hidden py-0">
              <CardHeader className="flex flex-row items-center justify-between gap-3 border-b py-5">
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="size-5 text-primary" /> Properties
                  {!propertiesQuery.isLoading && !propertiesQuery.isError && (
                    <Badge variant="secondary">{properties.length}</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {propertiesQuery.isLoading ? (
                  <LoadingResults />
                ) : propertiesQuery.isError ? (
                  <ErrorResults
                    label="Properties"
                    onRetry={() => propertiesQuery.refetch()}
                  />
                ) : properties.length ? (
                  properties.slice(0, resultLimit).map((property) => (
                    <Link
                      key={property.id}
                      href={`/admin/properties/${encodeURIComponent(property.id)}`}
                      className="flex items-center justify-between gap-3 border-b px-5 py-4 transition-colors last:border-b-0 hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-medium">
                          {property.name}
                        </span>
                        <span className="block truncate text-sm text-muted-foreground">
                          {[property.city, property.state]
                            .filter(Boolean)
                            .join(", ") || property.address}
                          {property.vendor?.fullName
                            ? ` · ${property.vendor.fullName}`
                            : ""}
                        </span>
                      </span>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                    </Link>
                  ))
                ) : (
                  <NoResults label="properties" />
                )}
              </CardContent>
              {!propertiesQuery.isError && properties.length > resultLimit && (
                <div className="border-t p-3 text-right">
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={propertiesHref}>
                      View all properties <ArrowRight />
                    </Link>
                  </Button>
                </div>
              )}
            </Card>
          </div>
        )}
      </main>
    </AdminWorkspace>
  );
}

function LoadingResults() {
  return (
    <div className="space-y-3 p-5">
      {[1, 2, 3].map((item) => (
        <Skeleton key={item} className="h-14 w-full" />
      ))}
    </div>
  );
}

function ErrorResults({
  label,
  onRetry,
}: {
  label: string;
  onRetry: () => void;
}) {
  return (
    <div role="alert" className="space-y-3 p-6 text-sm">
      <p>{label} could not be searched right now.</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

function NoResults({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 p-10 text-center text-sm text-muted-foreground">
      <Search className="size-6" />
      No matching {label} found.
    </div>
  );
}
