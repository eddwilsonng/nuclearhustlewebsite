"use client";

import { locationMatcher } from "@/lib/jobs/locationMatcher";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { JobListItem, Company } from "@/lib/types";
import { JobCategory, getCategoryInfo } from "@/lib/categorize";
import { FilterSidebar } from "./FilterSidebar";
import { PaginatedJobResults } from "./PaginatedJobResults";
import { JobAlertForm } from "./JobAlertForm";
import { orderByFeaturedThenNewest } from "@/lib/jobs/sort";

interface JobListProps {
  jobs: JobListItem[];
  companies: Company[];
  initialPage?: number;
}

export function JobList({ jobs, companies, initialPage = 1 }: JobListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";
  const location = searchParams.get("location")?.trim() ?? "";
  const selectedCompany = searchParams.get("company");
  const selectedCategory = (searchParams.get("role") as JobCategory | null) || null;

  function setParam(key: string, value: string | null) {
    const next = new URLSearchParams(searchParams.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  const categoryOptions = useMemo(() => {
    const counts = new Map<JobCategory, number>();
    for (const job of jobs) {
      counts.set(job.category, (counts.get(job.category) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([category, count]) => ({
        category,
        name: getCategoryInfo(category).name,
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    let result = jobs;

    if (selectedCompany) {
      result = result.filter((job) => job.company_id === selectedCompany);
    }

    if (selectedCategory) {
      result = result.filter((job) => job.category === selectedCategory);
    }

    if (location) {
      const matches = locationMatcher(location);
      result = result.filter(job => matches(job.location));
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(query) ||
          job.location.toLowerCase().includes(query) ||
          job.company.name.toLowerCase().includes(query),
      );
    }

    return orderByFeaturedThenNewest(result);
  }, [jobs, selectedCompany, selectedCategory, searchQuery, location]);

  const resetKey = `${selectedCompany ?? ""}|${selectedCategory ?? ""}|${searchQuery}|${location}`;

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <FilterSidebar
        companies={companies}
        categories={categoryOptions}
        selectedCompany={selectedCompany}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        location={location}
        onClear={()=>router.replace(pathname,{scroll:false})}
        onRemoveLocation={()=>setParam("location",null)}
        resultCount={filteredJobs.length}
        totalCount={jobs.length}
        onCompanyChange={(value) => setParam("company", value)}
        onCategoryChange={(value) => setParam("role", value)}
        onSearchChange={(value) => setParam("q", value || null)}
      />

      <div className="min-w-0 flex-1">
        {filteredJobs.length === 0 ? (
          <div className="bg-surface px-6 py-12 text-center">
            <p className="font-sans text-base text-ink">No jobs match those filters.</p>
            <p className="mt-2 mb-6 font-sans text-sm text-secondary">
              Clear a filter, or get the Monday digest instead.
            </p>
            <div className="flex justify-center">
              <JobAlertForm />
            </div>
          </div>
        ) : (
          <PaginatedJobResults
            jobs={filteredJobs}
            initialPage={initialPage}
            resetKey={resetKey}
          />
        )}
      </div>
    </div>
  );
}
