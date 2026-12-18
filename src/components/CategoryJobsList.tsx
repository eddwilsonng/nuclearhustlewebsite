import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { getStateBySlug } from '@/lib/states';
import { isLiveFeatured } from '@/lib/jobs/sort';
import { getTotalPages } from '@/lib/jobs/pagination';
import type { JobWithCompany } from '@/lib/types';
import { DirectoryResults } from '@/app/jobs/DirectoryResults';
import { DirectorySearch, DirectorySort } from './DirectoryControls';
import { JobAlertForm } from './JobAlertForm';
import { POST_JOB_HREF } from './site-nav';
import '@/app/crew.css';
import '@/app/jobs/jobs.css';
import '@/app/jobs/[state]/state.css';
import '@/app/jobs/role-directory.css';

export type DirectoryQuery = { page?: string; q?: string; sort?: string; location?: string };
type Destination = { href: string; name: string };
type Group = { title: string; items: (Destination & { count: number })[]; more?: Destination };

function links({ items, more }: Group) {
  return (
    <>
      {items.map(({ name, href, count }) => (
        <Link key={href} href={href} prefetch={false}>{name} <span>{count}</span></Link>
      ))}
      {more && <Link href={more.href}>{more.name} <ArrowRight size={18} aria-hidden /></Link>}
    </>
  );
}

export function CategoryJobsList({
  jobs, basePath, page, query, title, parent, current, description, fixedState, groups,
}: {
  jobs: JobWithCompany[];
  basePath: string;
  page: number;
  query: DirectoryQuery;
  title: string;
  parent?: Destination;
  current: string;
  description?: string;
  fixedState?: string;
  groups: Group[];
}) {
  const q = typeof query.q === 'string' ? query.q.trim() : '';
  const term = q.toLowerCase();
  const matches = jobs.filter(job => !term || [job.title, job.company.name, job.location]
    .some(text => text.toLowerCase().includes(term)));
  const counts = new Map<string, number>();
  for (const job of matches) {
    if (job.state) counts.set(job.state, (counts.get(job.state) || 0) + 1);
  }

  const filters: Record<string, string> = {};
  if (q) filters.q = q;
  if (!fixedState && typeof query.location === 'string' && getStateBySlug(query.location)) {
    filters.location = query.location;
    if (!counts.has(query.location)) counts.set(query.location, 0);
  }
  const states = Array.from(counts, ([slug, count]) => ({
    slug, name: getStateBySlug(slug)?.name || slug, count,
  })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const results = matches.filter(job => !filters.location || job.state === filters.location);
  // DirectoryResults always separates paid placements, including in A–Z order.
  if (query.sort === 'alphabetical' || query.sort === 'featured') filters.sort = query.sort;
  if (filters.sort === 'alphabetical') {
    const now = new Date();
    results.sort((a, b) =>
      Number(isLiveFeatured(b, now)) - Number(isLiveFeatured(a, now)) ||
      a.title.localeCompare(b.title)
    );
  }
  const [primary, ...related] = groups.filter(group => group.items.length || group.more);

  return (
    <div className="crew jobs-board state-board role-board">
      <section className="crew-poster" aria-label="Search this directory">
        <div className="crew-wrap">
          <nav aria-label="Breadcrumb" className="state-path">
            <Link href="/">Home</Link> / <Link href="/jobs">Jobs</Link> /
            {parent && <><Link href={parent.href}>{parent.name}</Link> /</>}
            <span aria-current="page">{current}</span>
          </nav>
          <div className="role-title">
            <h1>{title}</h1>
            <Image src="/crew/helmet.svg" alt="" width={480} height={360} unoptimized priority />
          </div>
          {description && <p>{description}</p>}
          <DirectorySearch key={basePath} path={basePath}
            filters={filters} states={states} fixed={!!fixedState} />
        </div>
      </section>
      <div className="crew-wrap jb-grid">
        {primary && (
          <nav className="state-index state-role-index" aria-label={primary.title}>
            <h2>{primary.title}</h2>
            {links(primary)}
          </nav>
        )}
        <section className="crew-results" aria-label="Job listings">
          {primary && (
            <details className="state-roles">
              <summary>{primary.title} <ChevronDown size={18} aria-hidden /></summary>
              {links(primary)}
            </details>
          )}
          {(q || filters.location) && (
            <div className="role-applied">
              <span>{[q, getStateBySlug(filters.location || '')?.name].filter(Boolean).join(' · ')}</span>
              <Link href={basePath} scroll={false}>Clear filters</Link>
            </div>
          )}
          <DirectoryResults jobs={results} page={Math.min(page, getTotalPages(results.length))}
            basePath={basePath} filters={filters} hideField
            controls={<DirectorySort path={basePath} filters={filters} />} />
          {!results.length && (
            <div className="jb-empty">
              <h3>{jobs.length ? 'No matching jobs' : 'No openings right now'}</h3>
              <p>Try <Link href={parent?.href || '/jobs'}>{parent?.name || 'all jobs'}</Link> or get the Monday digest.</p>
              <JobAlertForm />
            </div>
          )}
        </section>
        <aside className="state-index state-related">
          {related.map(group => (
            <nav key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              {links(group)}
            </nav>
          ))}
          <section>
            <h2>Hiring{fixedState && ' in ' + fixedState}?</h2>
            <p>Reach nuclear professionals looking for their next role.</p>
            <Link href={POST_JOB_HREF}>Post a job <ArrowRight size={18} aria-hidden /></Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
