import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getActiveStateCategoryCombos } from '@/lib/data/static';
import {
  getAllJobsByStateAndCategory,
  getAllActiveCategoriesByState,
  getAllActiveStateCategoryCombos,
  getAllCompanies,
} from '@/lib/data/employer';
import { getStateBySlug } from '@/lib/states';
import { getCategoryInfo, getAllCategories, JobCategory } from '@/lib/categorize';
import { generateCategoryPageSchema, generateBreadcrumbSchema } from '@/lib/seo/schema';
import { buildJobsPaginationMetadata } from '@/lib/jobs/paginationMetadata';
import { getTotalPages, parsePageParam, buildJobsPageUrl } from '@/lib/jobs/pagination';

import { CategoryJobsList, type DirectoryQuery } from '@/components/CategoryJobsList';

interface PageProps {
  params: Promise<{ state: string; category: string }>;
  searchParams: Promise<DirectoryQuery>;
}

// Statically generate only the state×category pairs that have live jobs. Any
// other valid pair still resolves on demand and is noindexed (zero listings).
export function generateStaticParams() {
  return getActiveStateCategoryCombos().map(({ stateSlug, category }) => ({
    state: stateSlug,
    category,
  }));
}

function isValidPair(state: string, category: string): boolean {
  if (!getStateBySlug(state)) return false;
  return category !== 'other' && getAllCategories().includes(category as JobCategory);
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { state, category } = await params;
  const { page: pageParam } = await searchParams;

  if (!isValidPair(state, category)) return { title: 'Not Found | Nuclear Hustle' };

  const stateInfo = getStateBySlug(state)!;
  const categoryInfo = getCategoryInfo(category as JobCategory);
  const jobs = await getAllJobsByStateAndCategory(state, category as JobCategory);
  const basePath = `/jobs/${state}/${category}`;

  const metadata = buildJobsPaginationMetadata({
    pageParam,
    totalJobs: jobs.length,
    basePath,
    page1Title: `Nuclear ${categoryInfo.name} Jobs in ${stateInfo.name} — ${jobs.length} Positions | Nuclear Hustle`,
    page1Description: `Browse ${jobs.length} nuclear ${categoryInfo.name.toLowerCase()} jobs in ${stateInfo.name}. ${categoryInfo.description}`.slice(0, 155),
    pagedTitle: (page, totalPages) =>
      `Nuclear ${categoryInfo.name} Jobs in ${stateInfo.name} — Page ${page} of ${totalPages} | Nuclear Hustle`,
    pagedDescription: (page, totalPages, totalJobs) =>
      `Page ${page} of ${totalPages} — ${totalJobs} nuclear ${categoryInfo.name.toLowerCase()} jobs in ${stateInfo.name}.`,
  });
  const { q, location, sort } = await searchParams;
  return q || location || sort
    ? { ...metadata, alternates: null, robots: { index: false, follow: true } }
    : metadata;
}

export default async function StateCategoryPage({ params, searchParams }: PageProps) {
  const { state, category } = await params;
  const { page: pageParam } = await searchParams;
  const page = parsePageParam(pageParam);

  if (!isValidPair(state, category)) notFound();

  const stateInfo = getStateBySlug(state)!;
  const categoryInfo = getCategoryInfo(category as JobCategory);
  const jobs = await getAllJobsByStateAndCategory(state, category as JobCategory);
  const basePath = `/jobs/${state}/${category}`;
  const totalPages = getTotalPages(jobs.length);

  if (page > totalPages && totalPages > 0) {
    redirect(buildJobsPageUrl(basePath, totalPages));
  }

  // Sidebar cross-links: other roles in this state, and this role in other states.
  const otherRolesInState = (await getAllActiveCategoriesByState(state)).filter(
    (c) => c.category !== category
  );
  const sameRoleOtherStates = (await getAllActiveStateCategoryCombos())
    .filter((c) => c.category === category && c.stateSlug !== state)
    .map((c) => ({ ...c, state: getStateBySlug(c.stateSlug) }))
    .filter((c) => c.state)
    .slice(0, 10);

  const companies = await getAllCompanies();
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));
  const url = `https://www.nuclearhustle.com${basePath}`;
  const schemaData = generateCategoryPageSchema({
    categoryName: `${categoryInfo.name} in ${stateInfo.name}`,
    categoryDescription: `Nuclear ${categoryInfo.name.toLowerCase()} jobs in ${stateInfo.name}. ${categoryInfo.description}`,
    jobCount: jobs.length,
    jobs: jobs.slice(0, 50),
    companies: companyMap,
    states: [stateInfo.name],
    url,
  });

  const breadcrumbData = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.nuclearhustle.com/' },
    { name: 'Jobs', url: 'https://www.nuclearhustle.com/jobs' },
    { name: `${stateInfo.name} Jobs`, url: `https://www.nuclearhustle.com/jobs/${state}` },
    { name: `${categoryInfo.name} Jobs in ${stateInfo.name}`, url },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />

      <CategoryJobsList
        jobs={jobs}
        basePath={basePath}
        query={await searchParams}
        page={page}
        title={`Nuclear ${categoryInfo.name} jobs in ${stateInfo.name}`}
        current={categoryInfo.name}
        fixedState={stateInfo.name}
        parent={{ href: '/jobs/' + state, name: stateInfo.name }}
        groups={[
          { title: 'Other roles in ' + stateInfo.name,
            items: otherRolesInState.map(({ category, name, count }) => ({
              href: `/jobs/${state}/${category}`, name, count,
            })),
            more: { href: '/jobs/' + state, name: `All ${stateInfo.name} jobs` },
          },
          { title: categoryInfo.name + ' in other states',
            items: sameRoleOtherStates.map(({ stateSlug, state, count }) => ({
              href: `/jobs/${stateSlug}/${category}`, name: state!.name, count,
            })),
            more: { href: '/jobs/role/' + category, name: `All ${categoryInfo.name.toLowerCase()} jobs` },
          },
        ]}
      />
    </>
  );
}
