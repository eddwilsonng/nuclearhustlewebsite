import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getAllStateSlugs, toJobListItem } from '@/lib/data/static';
import {
  getAllJobsByState,
  getAllActiveCategoriesByState,
  getAllActiveStates,
} from '@/lib/data/employer';
import { getStateBySlug } from '@/lib/states';
import { JobSearch } from '@/components/home/JobSearch';
import { JobAlertForm } from '@/components/JobAlertForm';
import { ArrowRight, Bell, ChevronDown, Star } from 'lucide-react';
import { getCategoryInfo } from '@/lib/categorize';
import { isLiveFeatured } from '@/lib/jobs/sort';
import { StateJobRow } from './StateJobRow';
import '../../crew.css';
import '../jobs.css';
import './state.css';
import { buildJobsPaginationMetadata } from '@/lib/jobs/paginationMetadata';
import { getVisibleCount, getPageNavItems, JOBS_PAGE_SIZE, getTotalPages, parsePageParam, buildJobsPageUrl } from '@/lib/jobs/pagination';
import { generateBreadcrumbSchema } from '@/lib/seo/schema';
import { JOB_ALERTS_HREF, POST_JOB_HREF } from "@/components/site-nav";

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
  const visible = jobs.slice(0, getVisibleCount(page));
  const now = new Date();
  const featured = visible.filter(job => isLiveFeatured(job, now));
  const ordinary = visible.filter(job => !isLiveFeatured(job, now));
  const renderRow = (job: typeof jobs[number]) => (
    <StateJobRow
      key={job.slug}
      job={toJobListItem(job)}
      logo={job.company.logo_url}
      field={job.category === 'other' ? undefined : getCategoryInfo(job.category).name}
      featured={isLiveFeatured(job, now)}
    />
  );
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
          <div className="jb-heading">
            <h2>{jobs.length.toLocaleString('en-US')} {jobs.length === 1 ? 'job' : 'jobs'}</h2>
            <Link href={JOB_ALERTS_HREF}><Bell size={17} aria-hidden /> Get job alerts</Link>
          </div>
          {!!featured.length && (
            <section className="crew-spotlight">
              <div className="crew-promotion">
                <h3><Star size={19} fill="currentColor" aria-hidden /> Featured jobs</h3>
                <Link href="/pricing">Feature a job</Link>
              </div>
              <ul>{featured.map(renderRow)}</ul>
            </section>
          )}
          <ul aria-label="Latest jobs">{ordinary.map(renderRow)}</ul>
          {!jobs.length && (
            <div className="jb-empty">
              <h3>No jobs currently listed in {stateInfo.name}.</h3>
              <p>Get the Monday job digest or <Link href="/jobs">browse all jobs</Link>.</p>
              <JobAlertForm />
            </div>
          )}
          {totalPages > 1 && (
            <>
              <p className="state-progress" aria-live="polite">
                Showing {visible.length} of {jobs.length} jobs · Page {page} of {totalPages}
              </p>
              {page < totalPages && (
                <Link className="crew-action jb-more" scroll={false} prefetch={false}
                  href={buildJobsPageUrl(basePath, page + 1)}>
                  Load {Math.min(jobs.length - visible.length, JOBS_PAGE_SIZE)} more jobs
                </Link>
              )}
              <nav className="jb-pages" aria-label="Job listing pages">
                {getPageNavItems(page, totalPages).map((n, i) => n ? (
                  <Link key={n} prefetch={false} href={buildJobsPageUrl(basePath, n)}
                    aria-current={page === n ? 'page' : undefined}>{n}</Link>
                ) : <span key={'gap' + i}>…</span>)}
              </nav>
            </>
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
