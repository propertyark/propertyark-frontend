import type { Metadata } from "next";
import { AdminSearchResultsPage } from "@/features/admin/components/admin-search-results-page";

export const metadata: Metadata = { title: "Search | PropertyArk Admin" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  return <AdminSearchResultsPage query={typeof q === "string" ? q : ""} />;
}
