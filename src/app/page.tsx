import Link from "next/link";
import {
  getAllJobsForList,
  getAllCompanies,
  getAllActiveStates,
  getAllActiveCategories,
} from "@/lib/data/employer";
import { companyLogoSrc } from "@/lib/companies/logos";
import { CompanyMark } from "@/components/CompanyMark";
import { getJobsByCompany } from "@/lib/data/static";
import { JobAlertForm } from "@/components/JobAlertForm";
import { HomeFaq } from "@/components/HomeFaq";
import { ArrowRight, MapPin, Search, Star } from "lucide-react";
import Image from "next/image";
import { BoardFilters } from "@/components/home/BoardFilters";
import { JobRow } from "@/components/home/JobRow";
import { isLiveFeatured } from "@/lib/jobs/sort";
import {
  FEATURED_DURATION_DAYS,
  featuredPriceLabel,
} from "@/lib/jobs/featuredOffer";
import "./crew.css";
import type { Metadata } from "next";
import { POST_JOB_HREF } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Nuclear Hustle | Job Board Built for Nuclear Professionals",
  description:
    "Find nuclear power plant jobs across the US. Browse reactor operator, engineering, and health physics roles at top operators. Updated daily.",
  keywords: [
    "nuclear jobs",
    "nuclear power plant jobs",
    "reactor operator jobs",
    "nuclear engineer jobs",
    "nuclear careers",
  ],
  alternates: { canonical: "/" },
};

type Query = Promise<{ role?: string }>;

export default async function Home({ searchParams }: { searchParams: Query }) {
  const [jobs, companies, states, fields, query] = await Promise.all([
    getAllJobsForList(),
    getAllCompanies(),
    getAllActiveStates(),
    getAllActiveCategories(),
    searchParams,
  ]);
  const role = fields.find((f) => f.category === query.role)?.category ?? "";
  const results = jobs.filter((job) => !role || job.category === role);
  const count = results.length.toLocaleString("en-US");
  const now = new Date();
  const featured = results.filter((job) => isLiveFeatured(job, now));
  const latest = results
    .filter((job) => !isLiveFeatured(job, now))
    .slice(0, 10);
  const href = role ? "/jobs?role=" + encodeURIComponent(role) : "/jobs";
  const employers = new Map(companies.map((c) => [c.id, c]));
  const names = new Map(fields.map((f) => [f.category, f.name]));
  const renderJob = (job: (typeof jobs)[number]) => (
    <JobRow
      key={job.slug}
      job={job}
      logo={employers.get(job.company_id)?.logo_url}
      field={job.category === "other" ? undefined : names.get(job.category)}
    />
  );
  return (
    <div className="crew">
      <div className="crew-wrap crew-board">
        <section className="crew-poster" aria-label="Find work">
          <div>
            <h1>
              Go nuclear.
              <span className="sr-only"> Find nuclear jobs in the US.</span>
            </h1>
            <p>Find your next job in US nuclear energy.</p>
            <Image
              src="/crew/helmet.svg"
              alt=""
              width={480}
              height={360}
              priority
              unoptimized
            />
            <form action="/jobs" method="get" role="search">
              <label>
                <Search aria-hidden size={20} />
                <input
                  aria-label="Search jobs"
                  type="search"
                  name="q"
                  placeholder="Job title or company"
                />
              </label>
              <label>
                <MapPin aria-hidden size={20} />
                <input
                  aria-label="City or state"
                  type="search"
                  name="location"
                  placeholder="City or state"
                />
              </label>
              {role && <input type="hidden" name="role" value={role} />}

              <button className="crew-action">
                Search jobs <ArrowRight size={20} aria-hidden />
              </button>
            </form>
          </div>
        </section>
        <section id="roles" className="crew-results">
          <div className="crew-tools">
            <h2 aria-live="polite">
              Nuclear jobs <sup>{count}</sup>
            </h2>
            <BoardFilters
              role={role}
              fields={fields.map(({ category, name }) => ({ category, name }))}
            />
          </div>
          <section className="crew-spotlight" aria-labelledby="featured-title">
            <div className="crew-promotion">
              <div>
                <h3 id="featured-title">
                  <Star size={20} fill="currentColor" aria-hidden />
                  Featured jobs
                </h3>
                {!featured.length && (
                  <p>
                    Pin your job here for {FEATURED_DURATION_DAYS} days ·{" "}
                    {featuredPriceLabel()}.
                  </p>
                )}
              </div>
              <Link href="/pricing">
                Feature a job <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
            {!!featured.length && <ul>{featured.map(renderJob)}</ul>}
          </section>
          {!!latest.length && (
            <ul aria-label="Latest jobs">{latest.map(renderJob)}</ul>
          )}
          {!results.length && (
            <p className="py-8">No matching jobs. Try another field.</p>
          )}
          <div className="crew-end">
            {role && <Link href="/#roles">Clear filters</Link>}
            <Link href={href}>
              {role ? "See matching jobs" : "All nuclear jobs"}{" "}
              <ArrowRight size={19} aria-hidden />
            </Link>
          </div>
        </section>
      </div>
      <OperatorWall />
      <section className="crew-wrap crew-directories">
        <div>
          <h2>Where the jobs are</h2>
          <p>Browse open roles by state or by field of work.</p>
          {states.slice(0, 8).map(({ state, count }) => (
            <Link key={state.slug} href={"/jobs/" + state.slug}>
              {state.name} <span>{count.toLocaleString("en-US")}</span>
            </Link>
          ))}
          <Link href="/outages">
            View the outage schedule <ArrowRight aria-hidden size={18} />
          </Link>
        </div>
        <div>
          <h2>By field</h2>
          <p>Explore careers across the nuclear industry.</p>
          {[...fields]
            .sort((a, b) => b.count - a.count)
            .slice(0, 7)
            .map((f) => (
              <Link key={f.category} href={"/jobs/role/" + f.category}>
                {f.name} <span>{f.count.toLocaleString("en-US")}</span>
              </Link>
            ))}
        </div>
      </section>
      <HomeFaq />
      <section id="alerts" className="crew-alert">
        <div className="crew-wrap">
          <div>
            <h2>New roles every Monday.</h2>
            <p>Get the week’s nuclear jobs grouped by region in your inbox.</p>
          </div>
          <JobAlertForm heading="Email address" description="" />
        </div>
      </section>
      <section className="crew-wrap crew-hire">
        <div>
          <h3>Hire where nuclear people already look</h3>
          <p>
            Reach licensed operators, engineers and health physics technicians.
          </p>
        </div>
        <Link className="crew-action" href={POST_JOB_HREF}>
          Post a job <ArrowRight aria-hidden size={18} />
        </Link>
      </section>
    </div>
  );
}
function OperatorWall() {
  const operators = [
    "constellation",
    "duke",
    "dominion",
    "entergy",
    "nextera",
    "tva",
  ]
    .map((id) => ({
      id,
      rows: getJobsByCompany(id),
      src: companyLogoSrc({ id }),
    }))
    .filter((x) => x.rows.length && x.src);
  if (!operators.length) return null;
  return (
    <section className="crew-wrap crew-operators">
      <h2>Hiring from America’s largest operators</h2>
      <ul>
        {operators.map(({ id, rows, src }) => (
          <li key={id}>
            <Link href={"/companies/" + id}>
              <CompanyMark
                src={src!}
                width={144}
                height={52}
                className="h-12 w-28 object-contain"
              />
              <strong>{rows[0].company.name}</strong>
              <span>{rows.length} open</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/companies">All operators →</Link>
    </section>
  );
}
