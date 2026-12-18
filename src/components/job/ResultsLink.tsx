"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const fallback = () => "/jobs";

export function rememberResults(slug: string) {
  try {
    sessionStorage.setItem(
      "last-job-search",
      JSON.stringify({ slug, path: window.location.pathname, search: window.location.search }),
    );
  } catch {
    // Storage may be disabled. The jobs directory remains available.
  }
}

export function ResultsLink({ slug }: { slug: string }) {
  const href = useSyncExternalStore(
    subscribe,
    () => {
      try {
        const entry = JSON.parse(
          sessionStorage.getItem("last-job-search") || "null",
        );
        if (entry?.slug === slug && /^\/jobs(?:\/[a-z-]+){1,3}$/.test(entry.path))
          return entry.path + (entry.search?.startsWith("?") ? entry.search : "");
        if (entry?.slug === slug && entry.search?.startsWith("?"))
          return "/jobs" + entry.search;
      } catch {
        return fallback();
      }
      return fallback();
    },
    fallback,
  );
  return (
    <Link href={href}>
      <ArrowLeft size={18} aria-hidden />
      {href === "/jobs" ? "All jobs" : "Back to results"}
    </Link>
  );
}
