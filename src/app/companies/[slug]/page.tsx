import fleet from "@/data/plants.json";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getCompanies,
  getPlantsByCompany,
  toJobListItem,
} from "@/lib/data/static";
import {
  getAllCompanies,
  getAnyCompanyById,
  getAllJobsByCompany,
} from "@/lib/data/employer";
import { companyLogoSrc } from "@/lib/companies/logos";
import { CompanyMark } from "@/components/CompanyMark";
import { JobRow } from "@/components/home/JobRow";
import { SaveJobButton } from "@/components/job/SaveJobButton";
import "../../crew.css";
import "../../jobs/jobs.css";
import "../companies.css";

// The company directory still uses three legacy identifiers.
const plantSlugs: Record<string, string> = {
  "nine-mile": "nine-mile-point",
  "vc-summer": "summer",
  ano: "arkansas-nuclear-one",
};
const pageSize = 25;
function pageNumber(value?: string | string[]) {
  return typeof value === "string" && /^[1-9]\d*$/.test(value)
    ? Number(value)
    : 1;
}
interface PageProps {
  searchParams: Promise<{ page?: string | string[] }>;
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const companies = getCompanies();
  return companies.map((company) => ({ slug: company.id }));
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = await getAnyCompanyById(slug);

  if (!company) return { title: "Company Not Found | Nuclear Hustle" };

  const jobs = await getAllJobsByCompany(slug);
  const title = `${company.name} Nuclear Jobs — ${jobs.length} Positions | Nuclear Hustle`;
  const description = `Find ${jobs.length} nuclear jobs at ${company.name}. Browse open positions and apply today.`;

  const page = pageNumber((await searchParams).page);
  const url = `/companies/${slug}` + (page > 1 ? "?page=" + page : "");
  return {
    title: page > 1 ? title + " — Page " + page : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: page > 1 ? title + " — Page " + page : title,
      description,
      url,
      type: "website",
      siteName: "Nuclear Hustle",
      images: [
        { url: "/opengraph-image", width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page > 1 ? title + " — Page " + page : title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function CompanyPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const company = await getAnyCompanyById(slug);

  if (!company) notFound();

  const plants = getPlantsByCompany(slug);
  const jobs = await getAllJobsByCompany(slug);
  const page = pageNumber((await searchParams).page);
  const pages = Math.max(1, Math.ceil(jobs.length / pageSize));
  if (page > pages) notFound();
  const start = (page - 1) * pageSize;
  const href = (n: number) =>
    "/companies/" + slug + (n === 1 ? "" : "?page=" + n) + "#openings";
  const logo = companyLogoSrc(company);
  const otherCompanies = (await getAllCompanies())
    .filter((c) => c.id !== slug)
    .slice(0, 6);

  const plantsByRegion = plants.reduce(
    (acc, plant) => {
      if (!acc[plant.region]) acc[plant.region] = [];
      acc[plant.region].push(plant);
      return acc;
    },
    {} as Record<string, typeof plants>,
  );

  return (
    <div className="crew employers">
      <div className="employer-banner">
        <div className="crew-wrap">
          <nav aria-label="Breadcrumb">
            <Link href="/">Home</Link> /{" "}
            <Link href="/companies">Companies</Link> /{" "}
            <span aria-current="page">{company.name}</span>
          </nav>
          <div className="flex items-center gap-5">
            {logo && (
              <div className="employer-logo">
                <CompanyMark
                  src={logo}
                  width={150}
                  height={78}
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <h1>{company.name}</h1>
          </div>
          {company.description && <p>{company.description}</p>}
          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-5 items-center">
            {jobs.length > 0 && (
              <a className="crew-action" href="#openings">
                {jobs.length} open job{jobs.length === 1 ? "" : "s"} ↓
              </a>
            )}
            {plants.length > 0 && (
              <a className="plant-jump" href="#plants">
                {plants.length} nuclear plant{plants.length === 1 ? "" : "s"} ↓
              </a>
            )}
            {company.careers_url && (
              <a
                href={company.careers_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Careers page ↗
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="crew-wrap employer-list">
        <section id="openings">
          <div className="employer-heading">
            <h2>Open positions</h2>
            {pages > 1 && (
              <span>
                {start + 1}–{Math.min(start + pageSize, jobs.length)} of{" "}
                {jobs.length}
              </span>
            )}
            {jobs.length > 0 && (
              <Link href={"/jobs?company=" + encodeURIComponent(slug)}>
                Filter jobs →
              </Link>
            )}
          </div>
          {jobs.length ? (
            <ul>
              {jobs.slice(start, start + pageSize).map((job) => (
                <JobRow
                  key={job.id}
                  job={toJobListItem(job)}
                  logo={company.logo_url}
                  action={<SaveJobButton jobSlug={job.slug} jobId={job.id} />}
                />
              ))}
            </ul>
          ) : (
            <p className="py-6">
              No open positions currently listed.{" "}
              <Link className="underline" href="/jobs">
                Browse all jobs
              </Link>
            </p>
          )}
          {pages > 1 && (
            <nav aria-label="Job pages" className="company-pages">
              {page > 1 && <Link href={href(page - 1)}>← Previous</Link>}
              <span>
                Page {page} of {pages}
              </span>
              {page < pages && <Link href={href(page + 1)}>Next →</Link>}
            </nav>
          )}
        </section>
        {plants.length > 0 && (
          <section id="plants">
            <div className="employer-heading">
              <h2>Nuclear plants</h2>
            </div>
            <div className="employer-columns">
              {Object.entries(plantsByRegion).map(([region, sites]) => (
                <div key={region}>
                  <h3 className="font-bold mb-2">{region}</h3>
                  <ul>
                    {sites.map((site) => {
                      const slug = plantSlugs[site.id] ?? site.id;
                      const place = fleet.plants.find((p) => p.id === slug);
                      return (
                        <li key={site.id}>
                          <Link href={"/plants/" + slug}>
                            {site.name}
                            {place && (
                              <small>
                                {place.city}, {place.state}
                              </small>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}
        <section>
          <div className="employer-heading">
            <h2>Other companies</h2>
            <Link href="/companies">All companies →</Link>
          </div>
          <ul className="employer-columns">
            {otherCompanies.map((c) => (
              <li key={c.id}>
                <Link href={"/companies/" + c.id}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
