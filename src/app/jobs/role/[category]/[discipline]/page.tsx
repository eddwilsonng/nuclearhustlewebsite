import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import {
  getAllJobsByEngineeringDiscipline,
  getAllActiveEngineeringDisciplines,
  getAllActiveStates,
  getAllCompanies,
} from '@/lib/data/employer';
import {
  getAllEngineeringDisciplineSlugs,
  getEngineeringDisciplineInfo,
} from '@/lib/categorize';
import { generateCategoryPageSchema } from '@/lib/seo/schema';
import { buildJobsPaginationMetadata } from '@/lib/jobs/paginationMetadata';
import { getTotalPages, parsePageParam, buildJobsPageUrl } from '@/lib/jobs/pagination';

import { CategoryJobsList, type DirectoryQuery } from '@/components/CategoryJobsList';

interface PageProps {
  params: Promise<{ category: string; discipline: string }>;
  searchParams: Promise<DirectoryQuery>;
}

// Only engineering currently exposes discipline sub-facets. Other categories
// have no nested pages, so this dynamic segment is statically generated only
// for the engineering disciplines and 404s otherwise.
export function generateStaticParams() {
  return getAllEngineeringDisciplineSlugs().map((discipline) => ({
    category: 'engineering',
    discipline,
  }));
}

function isEngineeringDiscipline(category: string, discipline: string) {
  return category === 'engineering' && !!getEngineeringDisciplineInfo(discipline);
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { category, discipline } = await params;
  const { page: pageParam } = await searchParams;

  if (!isEngineeringDiscipline(category, discipline)) {
    return { title: 'Category Not Found | Nuclear Hustle' };
  }

  const info = getEngineeringDisciplineInfo(discipline)!;
  const jobs = await getAllJobsByEngineeringDiscipline(discipline);
  const basePath = `/jobs/role/${category}/${discipline}`;

  const metadata = buildJobsPaginationMetadata({
    pageParam,
    totalJobs: jobs.length,
    basePath,
    page1Title: `${info.title} Jobs — ${jobs.length} Positions | Nuclear Hustle`,
    page1Description: `Browse ${jobs.length} ${info.title.toLowerCase()} jobs across the US. ${info.description}`.slice(0, 155),
    pagedTitle: (page, totalPages) =>
      `${info.title} Jobs — Page ${page} of ${totalPages} | Nuclear Hustle`,
    pagedDescription: (page, totalPages, totalJobs) =>
      `Page ${page} of ${totalPages} — ${totalJobs} ${info.title.toLowerCase()} jobs across the US.`,
  });
  const { q, location, sort } = await searchParams;
  return q || location || sort
    ? { ...metadata, alternates: null, robots: { index: false, follow: true } }
    : metadata;
}

export default async function DisciplinePage({ params, searchParams }: PageProps) {
  const { category, discipline } = await params;
  const { page: pageParam } = await searchParams;
  const page = parsePageParam(pageParam);

  if (!isEngineeringDiscipline(category, discipline)) notFound();

  const info = getEngineeringDisciplineInfo(discipline)!;
  const jobs = await getAllJobsByEngineeringDiscipline(discipline);
  const basePath = `/jobs/role/${category}/${discipline}`;
  const totalPages = getTotalPages(jobs.length);

  if (page > totalPages && totalPages > 0) {
    redirect(buildJobsPageUrl(basePath, totalPages));
  }

  const activeStates = await getAllActiveStates();
  const siblingDisciplines = (await getAllActiveEngineeringDisciplines()).filter(
    (d) => d.slug !== discipline
  );

  const companies = await getAllCompanies();
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));

  const url = `https://www.nuclearhustle.com${basePath}`;
  const schemaData = generateCategoryPageSchema({
    categoryName: info.title,
    categoryDescription: info.description,
    jobCount: jobs.length,
    jobs: jobs.slice(0, 50),
    companies: companyMap,
    states: activeStates.map((s) => s.state.name),
    url,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <CategoryJobsList
        jobs={jobs}
        basePath={basePath}
        query={await searchParams}
        page={page}
        title={info.title + ' jobs'}
        current={info.name}
        description={info.description}
        parent={{ href: '/jobs/role/engineering', name: 'Engineering' }}
        groups={[{
          title: 'Other disciplines',
          items: siblingDisciplines.map(({ slug, name, count }) => ({
            href: '/jobs/role/engineering/' + slug, name, count,
          })),
          more: { href: '/jobs/role/engineering', name: 'All engineering jobs' },
        }]}
      />
    </>
  );
}
