"use client";

import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";

export function BoardFilters({
  fields,
  role,
}: {
  fields: { category: string; name: string }[];
  role: string;
}) {
  const router = useRouter();
  const [value, update] = useOptimistic(role);
  const [pending, start] = useTransition();
  return (
    <form aria-label="Filter latest jobs" action="/#roles" aria-busy={pending}>
      <select
        name="role"
        aria-label="Field of work"
        value={value}
        onChange={(event) => {
          const next = event.target.value;
          start(() => {
            update(next);
            router.replace(next ? "/?role=" + encodeURIComponent(next) : "/", {
              scroll: false,
            });
          });
        }}
      >
        <option value="">All fields</option>
        {fields.map((f) => (
          <option key={f.category} value={f.category}>
            {f.name}
          </option>
        ))}
      </select>
      <noscript>
        <button type="submit">Apply filters</button>
      </noscript>
    </form>
  );
}
