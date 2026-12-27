"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function AdminHeaderSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const search = query.trim();
    if (!search) return;
    router.push(`/admin/search?q=${encodeURIComponent(search)}`);
  }

  return (
    <form role="search" onSubmit={submit} className="relative w-full max-w-lg">
      <button
        type="submit"
        aria-label="Search admin records"
        className="absolute top-1/2 left-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Search className="size-4" />
      </button>
      <Input
        type="search"
        aria-label="Search users and properties"
        placeholder="Search users, properties, areas..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        maxLength={120}
        className="h-10 bg-surface pl-10"
      />
    </form>
  );
}
