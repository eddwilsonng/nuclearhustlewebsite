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

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const companies = getCompanies();
  return companies.map((company) => ({ slug: company.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = await getAnyCompanyById(slug);

  if (!company) return { title: "Company Not Found | Nuclear Hustle" };

  const jobs = await getAllJobsByCompany(slug);
  const title = `${company.name} Nuclear Jobs — ${jobs.length} Positions | Nuclear Hustle`;
  const description = `Find ${jobs.length} nuclear jobs at ${company.name}. Browse open positions and apply today.`;

  const url = `/companies/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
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
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function CompanyPage({ params }: PageProps) {
  const { slug } = await params;
  const company = await getAnyCompanyById(slug);

  if (!company) notFound();

  const plants = getPlantsByCompany(slug);
  const jobs = await getAllJobsByCompany(slug);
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
              <a href="#plants">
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
            {jobs.length > 0 && (
              <Link href={"/jobs?company=" + encodeURIComponent(slug)}>
                Filter jobs →
              </Link>
            )}
          </div>
          {jobs.length ? (
            <ul>
              {jobs.map((job) => (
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
                    {sites.map((site) => (
                      <li key={site.id}>
                        <Link href={"/plants/" + site.id}>{site.name}</Link>
                      </li>
                    ))}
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
