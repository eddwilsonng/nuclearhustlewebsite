import { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import {
  getAllJobsForList,
  getAllActiveStates,
  getAllActiveCategories,
  getAllCompanies,
} from "@/lib/data/employer";
import { JobList } from "@/components/JobList";
import Link from "next/link";
import "../crew.css";
import "./jobs.css";
import { CommunityBanner } from "@/components/CommunityBanner";
import { buildJobsPaginationMetadata } from "@/lib/jobs/paginationMetadata";
import {
  getTotalPages,
  parsePageParam,
  buildJobsPageUrl,
} from "@/lib/jobs/pagination";

interface PageProps {
  searchParams: Promise<{
    page?: string;
    q?: string;
    company?: string;
    role?: string;
  }>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const { page: pageParam } = await searchParams;
  const jobs = await getAllJobsForList();

  return buildJobsPaginationMetadata({
    pageParam,
    totalJobs: jobs.length,
    basePath: "/jobs",
    page1Title: "All Nuclear Jobs - Browse Open Positions | Nuclear Hustle",
    page1Description:
      "Browse all nuclear power plant jobs across the United States. Find reactor operator, engineering, maintenance, and health physics positions.",
    pagedTitle: (page, totalPages) =>
      `Nuclear Jobs — Page ${page} of ${totalPages} | Nuclear Hustle`,
    pagedDescription: (page, totalPages, totalJobs) =>
      `Page ${page} of ${totalPages} — browse ${totalJobs} nuclear power plant jobs across the United States.`,
  });
}

function JobListFallback() {
  return (
    <div className="border border-rule p-10 text-center">
      <p className="font-sans text-sm text-secondary">Loading jobs…</p>
    </div>
  );
}

export default async function JobsPage({ searchParams }: PageProps) {
  const { page: pageParam } = await searchParams;
  const page = parsePageParam(pageParam);
  const [jobs, companies, activeStates, activeCategories] = await Promise.all([
    getAllJobsForList(),
    getAllCompanies(),
    getAllActiveStates(),
    getAllActiveCategories(),
  ]);
  const totalPages = getTotalPages(jobs.length);

  if (page > totalPages) {
    redirect(buildJobsPageUrl("/jobs", totalPages));
  }

  return (
    <div className="crew jobs-board">
      <Suspense fallback={<JobListFallback />}>
        <JobList
          jobs={jobs}
          companies={companies}
          states={activeStates.map(({ state }) => state.name)}
        />
      </Suspense>
      <nav className="crew-wrap jb-directory" aria-label="More ways to browse">
        <div>
          <h2>Jobs by state</h2>
          {activeStates.map(({ state, count }) => (
            <Link key={state.slug} href={`/jobs/${state.slug}`}>
              {state.name} <span>{count}</span>
            </Link>
          ))}
        </div>
        <div>
          <h2>Jobs by role</h2>
          {activeCategories
            .filter(({ category }) => category !== "other")
            .map(({ category, name, count }) => (
              <Link key={category} href={`/jobs/role/${category}`}>
                {name} <span>{count}</span>
              </Link>
            ))}
        </div>
      </nav>
      <CommunityBanner variant="jobs" />
    </div>
  );
}
