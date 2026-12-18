import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import {
  getAllJobsByCategory,
  getAllActiveStates,
  getAllActiveCategories,
  getAllActiveEngineeringDisciplines,
  getAllCompanies,
} from '@/lib/data/employer';
import { getCategoryInfo, getAllCategories, JobCategory } from '@/lib/categorize';
import { generateCategoryPageSchema, generateBreadcrumbSchema } from '@/lib/seo/schema';
import { buildJobsPaginationMetadata } from '@/lib/jobs/paginationMetadata';
import { getTotalPages, parsePageParam, buildJobsPageUrl } from '@/lib/jobs/pagination';

import { CategoryJobsList, type DirectoryQuery } from '@/components/CategoryJobsList';

interface PageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<DirectoryQuery>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({ category }));
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const { page: pageParam } = await searchParams;
  const categoryInfo = getCategoryInfo(category as JobCategory);

  if (categoryInfo.id === 'other' && category !== 'other') {
    return { title: 'Category Not Found | Nuclear Hustle' };
  }

  const jobs = await getAllJobsByCategory(category as JobCategory);
  const basePath = `/jobs/role/${category}`;

  const metadata = buildJobsPaginationMetadata({
    pageParam,
    totalJobs: jobs.length,
    basePath,
    page1Title: `Nuclear ${categoryInfo.name} Jobs — ${jobs.length} Positions | Nuclear Hustle`,
    page1Description: `Browse ${jobs.length} nuclear ${categoryInfo.name.toLowerCase()} jobs across the US. ${categoryInfo.description}`.slice(0, 155),
    pagedTitle: (page, totalPages) =>
      `Nuclear ${categoryInfo.name} Jobs — Page ${page} of ${totalPages} | Nuclear Hustle`,
    pagedDescription: (page, totalPages, totalJobs) =>
      `Page ${page} of ${totalPages} — ${totalJobs} nuclear ${categoryInfo.name.toLowerCase()} jobs across the US.`,
  });
  const { q, location, sort } = await searchParams;
  return q || location || sort
    ? { ...metadata, alternates: null, robots: { index: false, follow: true } }
    : metadata;
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { category } = await params;
  const { page: pageParam } = await searchParams;
  const page = parsePageParam(pageParam);
  const categoryInfo = getCategoryInfo(category as JobCategory);
  const allCategories = getAllCategories();

  if (!allCategories.includes(category as JobCategory)) notFound();

  const jobs = await getAllJobsByCategory(category as JobCategory);
  const basePath = `/jobs/role/${category}`;
  const totalPages = getTotalPages(jobs.length);

  if (page > totalPages) {
    redirect(buildJobsPageUrl(basePath, totalPages));
  }
  const activeStates = await getAllActiveStates();
  // Exclude current category and 'other' from the sidebar list
  const activeCategories = (await getAllActiveCategories()).filter(
    (c) => c.category !== category && c.category !== 'other'
  );
  // Engineering exposes discipline sub-facets (electrical, mechanical, …).
  const engineeringDisciplines =
    category === 'engineering' ? await getAllActiveEngineeringDisciplines() : [];

  // Get company names for schema
  const companies = await getAllCompanies();
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));

  // Generate schema markup
  const url = `https://www.nuclearhustle.com/jobs/role/${category}`;
  const schemaData = generateCategoryPageSchema({
    categoryName: categoryInfo.name,
    categoryDescription: categoryInfo.description || '',
    jobCount: jobs.length,
    jobs: jobs.slice(0, 50),
    companies: companyMap,
    states: activeStates.map((s) => s.state.name),
    url,
  });
  const breadcrumbData = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.nuclearhustle.com/' },
    { name: 'Jobs', url: 'https://www.nuclearhustle.com/jobs' },
    { name: `${categoryInfo.name} Jobs`, url },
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
        title={`Nuclear ${categoryInfo.name} jobs`}
        current={categoryInfo.name}
        description={categoryInfo.description}
        groups={[
          { title: 'Disciplines', items: engineeringDisciplines.map(({ slug, name, count }) => ({
            href: '/jobs/role/engineering/' + slug, name, count,
          })) },
          { title: 'Other roles', items: activeCategories.map(({ category, name, count }) => ({
            href: '/jobs/role/' + category, name, count,
          })), more: { href: '/jobs', name: 'All jobs' } },
        ]}
      />
    </>
  );
}
