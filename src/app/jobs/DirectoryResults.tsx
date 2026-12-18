import type { ReactNode } from 'react';
import Link from 'next/link';
import { Bell, Star } from 'lucide-react';
import { JOB_ALERTS_HREF } from '@/components/site-nav';
import type { JobWithCompany } from '@/lib/types';
import { toJobListItem } from '@/lib/data/static';
import { getCategoryInfo } from '@/lib/categorize';
import { isLiveFeatured } from '@/lib/jobs/sort';
import { getVisibleCount, getPageNavItems, JOBS_PAGE_SIZE, getTotalPages } from '@/lib/jobs/pagination';
import { StateJobRow } from './[state]/StateJobRow';

export function DirectoryResults({ jobs, page, basePath, filters, controls, hideField }: {
  jobs: JobWithCompany[];
  page: number;
  basePath: string;
  filters?: Record<string, string>;
  controls?: ReactNode;
  hideField?: boolean;
}) {
  function pageUrl(n: number) {
    const params = new URLSearchParams(filters);
    if (n > 1) params.set('page', String(n));
    return params.size ? basePath + '?' + params : basePath;
  }
  const totalPages = getTotalPages(jobs.length);
  const visible = jobs.slice(0, getVisibleCount(page));
  const now = new Date();
  const featured = visible.filter(job => isLiveFeatured(job, now));
  const ordinary = visible.filter(job => !isLiveFeatured(job, now));
  const renderRow = (job: typeof jobs[number]) => (
    <StateJobRow
      key={job.slug}
      job={toJobListItem(job)}
      logo={job.company.logo_url}
      field={hideField || job.category === 'other' ? undefined : getCategoryInfo(job.category).name}
      featured={isLiveFeatured(job, now)}
    />
  );
  return (
    <>
      <div className="jb-heading">
        <h2 aria-live="polite">{jobs.length.toLocaleString('en-US')} {jobs.length === 1 ? 'job' : 'jobs'}</h2>
        {controls}
        <Link href={JOB_ALERTS_HREF} aria-label="Get job alerts"><Bell size={17} aria-hidden /><span className="directory-alert">Get job alerts</span></Link>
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
      <ul aria-label="Job results">{ordinary.map(renderRow)}</ul>
      {totalPages > 1 && (
        <>
          <p className="state-progress" aria-live="polite">
            Showing {visible.length} of {jobs.length} jobs · Page {page} of {totalPages}
          </p>
          {page < totalPages && (
            <Link className="crew-action jb-more" scroll={false} prefetch={false}
              href={pageUrl(page + 1)}>
              Load {Math.min(jobs.length - visible.length, JOBS_PAGE_SIZE)} more jobs
            </Link>
          )}
          <nav className="jb-pages" aria-label="Job listing pages">
            {getPageNavItems(page, totalPages).map((n, i) => n ? (
              <Link key={n} prefetch={false} href={pageUrl(n)}
                aria-current={page === n ? 'page' : undefined}>{n}</Link>
            ) : <span key={'gap' + i}>…</span>)}
          </nav>
        </>
      )}
    </>
  );
}
