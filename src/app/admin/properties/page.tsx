import type { Metadata } from "next";
import { AdminPropertiesPage } from "@/features/admin/components/admin-properties-page";

export const metadata: Metadata = {
  title: "Property Management | PropertyArk",
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{
    status?: string | string[];
    search?: string | string[];
  }>;
}) {
  const query = await searchParams;

  return (
    <AdminPropertiesPage
      initialStatus={
        typeof query.status === "string" ? query.status : undefined
      }
      initialSearch={
        typeof query.search === "string" ? query.search : undefined
      }
    />
  );
}
