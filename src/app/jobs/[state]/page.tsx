import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getAllStateSlugs } from '@/lib/data/static';
import {
  getAllJobsByState,
  getAllActiveCategoriesByState,
  getAllActiveStates,
} from '@/lib/data/employer';
import { getStateBySlug } from '@/lib/states';
import { JobSearch } from '@/components/home/JobSearch';
import { JobAlertForm } from '@/components/JobAlertForm';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { DirectoryResults } from '../DirectoryResults';
import '../../crew.css';
import '../jobs.css';
import './state.css';
import { buildJobsPaginationMetadata } from '@/lib/jobs/paginationMetadata';
import { getTotalPages, parsePageParam, buildJobsPageUrl } from '@/lib/jobs/pagination';
import { generateBreadcrumbSchema } from '@/lib/seo/schema';
import { POST_JOB_HREF } from "@/components/site-nav";

interface PageProps {
  params: Promise<{ state: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllStateSlugs();
  return slugs.map((state) => ({ state }));
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { state } = await params;
  const { page: pageParam } = await searchParams;
  const stateInfo = getStateBySlug(state);

  if (!stateInfo) return { title: 'State Not Found | Nuclear Hustle' };

  const jobs = await getAllJobsByState(state);
  const basePath = `/jobs/${state}`;

  return buildJobsPaginationMetadata({
    pageParam,
    totalJobs: jobs.length,
    basePath,
    page1Title: `${stateInfo.name} Nuclear Jobs — ${jobs.length} Position${jobs.length === 1 ? '' : 's'} | Nuclear Hustle`,
    page1Description: `Browse ${jobs.length} nuclear job${jobs.length === 1 ? '' : 's'} in ${stateInfo.name}. Reactor operator, engineering, and health physics roles at top operators.`,
    pagedTitle: (page, totalPages) =>
      `${stateInfo.name} Nuclear Jobs — Page ${page} of ${totalPages} | Nuclear Hustle`,
    pagedDescription: (page, totalPages, totalJobs) =>
      `Page ${page} of ${totalPages} — ${totalJobs} nuclear jobs in ${stateInfo.name}.`,
  });
}

export default async function StatePage({ params, searchParams }: PageProps) {
  const { state } = await params;
  const { page: pageParam } = await searchParams;
  const page = parsePageParam(pageParam);
  const stateInfo = getStateBySlug(state);

  if (!stateInfo) notFound();

  const jobs = await getAllJobsByState(state);
  const basePath = `/jobs/${state}`;
  const totalPages = getTotalPages(jobs.length);

  if (page > totalPages) {
    redirect(buildJobsPageUrl(basePath, totalPages));
  }
  const [categories, states] = await Promise.all([
    getAllActiveCategoriesByState(state),
    getAllActiveStates(),
  ]);
  const allActiveStates = states
    .filter(({ state: s }) => s.slug !== state)
    .slice(0, 12);

  const breadcrumbData = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.nuclearhustle.com/' },
    { name: 'Jobs', url: 'https://www.nuclearhustle.com/jobs' },
    { name: `${stateInfo.name} Jobs`, url: `https://www.nuclearhustle.com/jobs/${state}` },
  ]);

  const roles = categories.map(({ category, name, count }) => (
    <Link key={category} href={basePath + '/' + category} prefetch={false}>
      {name} <span>{count}</span>
    </Link>
  ));

  return (
    <div className="crew jobs-board state-board">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
      <section className="crew-poster" aria-label="Search nuclear jobs">
        <div className="crew-wrap">
          <nav aria-label="Breadcrumb" className="state-path">
            <Link href="/">Home</Link> / <Link href="/jobs">Jobs</Link> /
            <span aria-current="page">{stateInfo.name}</span>
          </nav>
          <h1>Nuclear jobs in {stateInfo.name}</h1>
          <Image src="/crew/helmet.svg" alt="" width={480} height={360} unoptimized priority />
          <JobSearch
            key={state}
            states={states.map(({ state }) => state.name).sort()}
            location={stateInfo.name}
            filters={{}}
          />
        </div>
      </section>

      <div className="crew-wrap jb-grid">
        {!!roles.length && (
          <nav className="state-index state-role-index" aria-label="Browse by role">
            <h2>Browse by role</h2>
            {roles}
          </nav>
        )}

        <section className="crew-results" aria-label="Job listings">
          {!!roles.length && (
            <details className="state-roles">
              <summary>Browse by role <ChevronDown size={18} aria-hidden /></summary>
              {roles}
            </details>
          )}
          <DirectoryResults jobs={jobs} page={page} basePath={basePath} />
          {!jobs.length && (
            <div className="jb-empty">
              <h3>No jobs currently listed in {stateInfo.name}.</h3>
              <p>Get the Monday job digest or <Link href="/jobs">browse all jobs</Link>.</p>
              <JobAlertForm />
            </div>
          )}
        </section>

        <aside className="state-index state-related">
          <nav aria-label="Other states">
            <h2>Other states</h2>
            {allActiveStates.map(({ state: other, count }) => (
              <Link key={other.slug} href={'/jobs/' + other.slug} prefetch={false}>
                {other.name} <span>{count}</span>
              </Link>
            ))}
            <Link href="/jobs">All locations <ArrowRight size={18} aria-hidden /></Link>
          </nav>
          <section>
            <h2>Hiring in {stateInfo.name}?</h2>
            <p>Post a role and reach nuclear professionals actively looking.</p>
            <Link href={POST_JOB_HREF}>Post a job <ArrowRight size={18} aria-hidden /></Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
