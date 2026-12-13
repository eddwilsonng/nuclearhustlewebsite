"use client";
import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { CompanyMark } from "@/components/CompanyMark";
import { companyInitials } from "@/lib/companies/logos";
type Entry = {
  id: string;
  name: string;
  plants: number;
  jobCount: number;
  logo?: string | null;
  isDirectEmployer: boolean;
};
export default function Directory({ companies }: { companies: Entry[] }) {
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("jobs");
  const results = companies.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (order === "name")
    results.sort((a, b) => a.name.localeCompare(b.name, "en"));
  return (
    <div className="crew-wrap employer-list">
      <div className="directory-tools">
        <label>
          <Search aria-hidden size={21} />
          <input
            type="search"
            aria-label="Search companies"
            placeholder="Search companies"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          Sort by
          <select value={order} onChange={(e) => setOrder(e.target.value)}>
            <option value="jobs">Most open jobs</option>
            <option value="name">Company A–Z</option>
          </select>
        </label>
      </div>
      <p role="status" className={query ? "pt-4" : "sr-only"}>
        {results.length
          ? results.length + " of " + companies.length + " employers"
          : "No companies found."}
      </p>
      {!results.length && (
        <button className="crew-action mt-4" onClick={() => setQuery("")}>
          Clear search
        </button>
      )}
      {results.map((company) => (
        <Link
          key={company.id}
          href={`/companies/${company.id}`}
          className="group flex items-center justify-between gap-3 border-b border-rule py-5 last:border-b-0 hover:bg-surface sm:gap-6  sm:py-5"
        >
          <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
            <div className="directory-logo">
              {company.logo ? (
                <CompanyMark
                  src={company.logo}
                  width={180}
                  height={64}
                  className="size-full object-contain"
                />
              ) : (
                <span className="flex size-10 items-center justify-center border border-rule font-mono text-xs font-bold text-secondary">
                  {companyInitials(company.name)}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <h2 className="font-sans text-base font-semibold tracking-tight text-ink">
                {company.name}
              </h2>
              <p className="mt-0.5 font-sans text-sm text-secondary">
                {company.isDirectEmployer
                  ? "Direct employer"
                  : !company.plants
                    ? null
                    : `${company.plants} plant${company.plants !== 1 ? "s" : ""}`}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-6">
            <span className="count font-sans text-sm text-secondary">
              <span className="font-semibold tabular-nums text-ink">
                {company.jobCount.toLocaleString("en-US")}
              </span>{" "}
              job{company.jobCount !== 1 ? "s" : ""}
            </span>
            <span
              className="hidden sm:block font-sans text-sm text-secondary group-hover:text-ink"
              aria-hidden="true"
            >
              →
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
