import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getRelatedJobs, toJobListItem } from "@/lib/data/static";
import { getAnyJobBySlug } from "@/lib/data/employer";
import { getCategoryInfo } from "@/lib/categorize";
import { getStateBySlug } from "@/lib/states";
import {
  parseJobDescription,
  formatSectionTitle,
} from "@/lib/parseJobDescription";
import { formatSalary } from "@/lib/salary";
import { generateBreadcrumbSchema } from "@/lib/seo/schema";
import {
  JobDescriptionBlock,
  JobDescriptionSection,
} from "@/components/job/JobDescriptionBlock";
import { JobFitBlock } from "@/components/job/JobFitBlock";
import { ApplicationActions } from "@/components/job/ApplicationActions";
import { ApplicationForm } from "@/components/job/ApplicationForm";
import { ViewTracker } from "@/components/job/ViewTracker";
import { SaveJobButton } from "@/components/job/SaveJobButton";
import { FlagJobButton } from "@/components/job/FlagJobButton";
import { ShareButtons } from "@/components/job/ShareButtons";
import { groupSkills } from "@/lib/skills/taxonomy";
import { fitMetaDescription, hasUsableFit } from "@/lib/jobs/fit";
import { formatDigestLocation } from "@/lib/email/digestModel";
import type { JobWithCompany } from "@/lib/types";
import { getPostedLabel } from "@/lib/jobs/dates";
import { getJobFacts, structuredText } from "@/lib/jobs/facts";
import { createClient } from "@/lib/supabase/server";
import { ResultsLink } from "@/components/job/ResultsLink";
import { JobRow } from "@/components/home/JobRow";
import { CompanyMark } from "@/components/CompanyMark";
import { companyLogoSrc, companyInitials } from "@/lib/companies/logos";
import { ArrowUpRight, MapPin, Star } from "lucide-react";
import "../../crew.css";
import "./detail.css";
import { JobAlertForm } from "@/components/JobAlertForm";
import { ExternalLinkButton, LinkButton } from "@/components/ui/LinkButton";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Role + location keeps multi-site postings distinct. Drop the brand, then the
// company, to stay near SERP width — never slice: a cut title collides with its
// siblings and shows a literal "…".
const TITLE_BUDGET = 60;

function jobPageTitle(job: JobWithCompany): string {
  const role = job.title.trim();
  const location = formatDigestLocation(job)
    .replace(/,?\s*USA$/i, "")
    .replace(/…$/, "")
    .trim();
  const city = location.split(",")[0].trim().toLowerCase();
  const where =
    location && !role.toLowerCase().includes(city)
      ? `${role} in ${location}`
      : role;
  const candidates = [
    `${where} — ${job.company.name} | Nuclear Hustle`,
    `${where} — ${job.company.name}`,
  ];
  return candidates.find((c) => c.length <= TITLE_BUDGET) ?? where;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getAnyJobBySlug(slug);

  if (!job) return { title: "Job Not Found | Nuclear Hustle" };

  const title = jobPageTitle(job);
  const description = fitMetaDescription(
    job.title,
    job.company.name,
    job.location,
    job.structured_description?.fit,
  );
  const url = `/job/${slug}`;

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
        {
          url: `/job/${slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/job/${slug}/opengraph-image`],
    },
  };
}

export default async function JobPage({ params }: PageProps) {
  const { slug } = await params;
  const job = await getAnyJobBySlug(slug);
  if (!job) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isAuthenticated = !!user;

  let initialSaved = false;
  let defaultName = "";
  let defaultEmail = "";
  let storedResumeName: string | null = null;
  if (user) {
    const [{ data: saved }, { data: profile }, { data: seeker }] =
      await Promise.all([
        supabase
          .from("saved_jobs")
          .select("id")
          .eq("user_id", user.id)
          .eq("job_slug", slug)
          .maybeSingle(),
        supabase
          .from("profiles")
          .select("full_name, email")
          .eq("id", user.id)
          .maybeSingle(),
        supabase
          .from("job_seeker_profiles")
          .select("resume_url, resume_filename")
          .eq("user_id", user.id)
          .maybeSingle(),
      ]);
    initialSaved = !!saved;
    storedResumeName = seeker?.resume_url
      ? (seeker.resume_filename ?? "Resume on file")
      : null;
    defaultName = profile?.full_name ?? "";
    defaultEmail = profile?.email ?? user.email ?? "";
  }

  const isEmployerJob = job.isEmployerJob;
  const relatedJobs = getRelatedJobs(job, 4);
  const categoryInfo = getCategoryInfo(job.category);
  const stateInfo = job.state ? getStateBySlug(job.state) : null;
  const facts = getJobFacts(job);
  const salaryLabel = formatSalary(job.salary);
  const grouped = groupSkills(job.structured_description?.skills);
  const isFeatured =
    job.is_featured &&
    job.featured_until &&
    new Date(job.featured_until) > new Date();

  const isRemote = job.work_mode === "remote";
  const locationParts = job.location.split(",").map((s: string) => s.trim());
  const city = isRemote
    ? (facts.plant?.city ?? "")
    : locationParts[0] || job.location;
  const region = isRemote
    ? (facts.plant?.state ?? stateInfo?.name ?? "")
    : locationParts[1] || stateInfo?.name || "";
  const locationLabel = isRemote
    ? facts.plant
      ? `Remote · supports ${facts.plant.name}`
      : "Remote"
    : facts.plant
      ? `${facts.plant.name}, ${job.location}`
      : job.location;

  const postedDate = new Date(job.scraped_at);
  const validThrough = new Date(postedDate);
  validThrough.setDate(validThrough.getDate() + 30);

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.nuclearhustle.com";
  const employmentTypeMap: Record<string, string> = {
    "full-time": "FULL_TIME",
    "part-time": "PART_TIME",
    contract: "CONTRACTOR",
    temporary: "TEMPORARY",
    internship: "INTERN",
  };
  const employmentSchema =
    employmentTypeMap[job.employment_type?.toLowerCase() ?? ""] ||
    (facts.employmentType === "Contract"
      ? "CONTRACTOR"
      : facts.employmentType === "Part-time"
        ? "PART_TIME"
        : "FULL_TIME");

  const descriptionFallback = [
    `${job.company.name} is hiring a ${job.title} in ${job.location}.`,
    `This is a ${categoryInfo.name.toLowerCase()} role in the nuclear power industry.`,
  ].join(" ");

  const structuredData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description || descriptionFallback,
    datePosted: job.scraped_at.split("T")[0],
    validThrough: validThrough.toISOString().split("T")[0],
    hiringOrganization: {
      "@type": "Organization",
      name: job.company.name,
      sameAs: job.company.careers_url,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: city,
        addressRegion: region,
        addressCountry: "US",
      },
    },
    directApply: isEmployerJob && job.application_type === "form",
    employmentType: employmentSchema,
    industry: "Nuclear Energy",
    identifier: {
      "@type": "PropertyValue",
      name: job.company.name,
      value: job.id,
    },
    url: `${siteUrl}/job/${job.slug}`,
  };

  if (isRemote) {
    structuredData.jobLocationType = "TELECOMMUTE";
    structuredData.applicantLocationRequirements = {
      "@type": "Country",
      name: "US",
    };
    if (!city) delete structuredData.jobLocation;
  }

  if (job.salary?.min || job.salary?.max) {
    structuredData.baseSalary = {
      "@type": "MonetaryAmount",
      currency: "USD",
      value: {
        "@type": "QuantitativeValue",
        minValue: job.salary.min ?? job.salary.max,
        maxValue: job.salary.max ?? job.salary.min,
        unitText: job.salary.period === "hour" ? "HOUR" : "YEAR",
      },
    };
  }

  const logo = companyLogoSrc(job.company);
  const applyUrl = job.url;
  const applyLabel =
    isEmployerJob && job.application_type === "form"
      ? "Apply for this role"
      : "Apply on employer site";
  const applyHref =
    isEmployerJob && job.application_type === "form" ? "#apply" : applyUrl;
  const applyExternal = !(isEmployerJob && job.application_type === "form");

  const breadcrumbItems = [
    { name: "Home", url: `${siteUrl}/` },
    { name: "Jobs", url: `${siteUrl}/jobs` },
    ...(stateInfo
      ? [{ name: stateInfo.name, url: `${siteUrl}/jobs/${stateInfo.slug}` }]
      : []),
    { name: job.title, url: `${siteUrl}/job/${job.slug}` },
  ];

  const factRows = [
    salaryLabel ? { label: "Salary", value: salaryLabel } : null,
    {
      label: "Location",
      value: isRemote
        ? locationLabel
        : formatDigestLocation(job) || job.location,
    },
    !isRemote && facts.plant
      ? { label: "Plant", value: facts.plant.name }
      : null,
    facts.workMode ? { label: "Work mode", value: facts.workMode } : null,
    facts.schedule ? { label: "Schedule", value: facts.schedule } : null,
    facts.travel ? { label: "Travel", value: facts.travel } : null,
    facts.employmentType
      ? { label: "Type", value: facts.employmentType }
      : null,
    categoryInfo.name !== "Other"
      ? { label: "Field", value: categoryInfo.name }
      : null,
    { label: "Posted", value: getPostedLabel(job.scraped_at) },
  ].filter(Boolean) as { label: string; value: string }[];

  const credentialSections = [
    { label: "Training and certifications", items: grouped.certifications },
    { label: "Security clearance", items: grouped.clearances },
    { label: "Skills and tools", items: grouped.skills },
  ].filter((section) => section.items.length > 0);

  const applyControl = applyExternal ? (
    <ExternalLinkButton
      href={applyHref}
      target="_blank"
      variant="primary"
      fullWidth
    >
      {applyLabel} <ArrowUpRight size={20} aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </ExternalLinkButton>
  ) : (
    <LinkButton href={applyHref} variant="primary" fullWidth>
      {applyLabel}
    </LinkButton>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)),
        }}
      />

      {isEmployerJob && (
        <ViewTracker jobId={job.id.replace(/^employer-/, "")} />
      )}

      <div className="crew jd">
        <div className="jd-top">
          <div className="crew-wrap">
            <nav aria-label="Breadcrumb" className="jd-trail">
              <ResultsLink slug={job.slug} />
              <Link href="/">Home</Link>
              <Link href="/jobs">Jobs</Link>
              {stateInfo && (
                <Link href={`/jobs/${stateInfo.slug}`}>{stateInfo.name}</Link>
              )}
              {categoryInfo.name !== "Other" && (
                <Link href={`/jobs/role/${job.category}`}>
                  {categoryInfo.name}
                </Link>
              )}
            </nav>
            <div className="jd-by">
              <Link href={`/companies/${job.company.id}`}>
                <span className="crew-mark" aria-hidden>
                  {logo ? (
                    <CompanyMark
                      src={logo}
                      width={54}
                      height={54}
                      className="size-full object-contain"
                    />
                  ) : (
                    companyInitials(job.company.name)
                  )}
                </span>
                {job.company.name}
              </Link>
              {isFeatured && (
                <span>
                  <Star size={15} fill="currentColor" aria-hidden /> Featured
                </span>
              )}
              {isEmployerJob && <span>Direct employer</span>}
            </div>
            <h1>{job.title}</h1>
            <div className="jd-line">
              <span>
                <MapPin size={19} aria-hidden />
                {isRemote
                  ? locationLabel
                  : formatDigestLocation(job) || job.location}
              </span>
              {salaryLabel && <strong>{salaryLabel}</strong>}
              {facts.employmentType && <span>{facts.employmentType}</span>}
              <time dateTime={job.scraped_at}>
                {getPostedLabel(job.scraped_at, "long")}
              </time>
            </div>
          </div>
        </div>
        <div className="crew-wrap jd-body">
          <aside aria-label="Application and job details">
            <ApplicationActions hasForm={!applyExternal}>
              {applyControl}
              <SaveJobButton
                jobSlug={job.slug}
                jobId={job.id}
                initialSaved={initialSaved}
                isAuthenticated={isAuthenticated}
                showLabel
                completeSaveIntent
              />
            </ApplicationActions>
            <section className="jd-facts">
              <h2>Job details</h2>
              <dl>
                {factRows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <div className="jd-share">
              <ShareButtons
                url={`${siteUrl}/job/${job.slug}`}
                title={job.title}
              />
            </div>
          </aside>
          <article className="jd-copy">
            {hasUsableFit(job.structured_description) &&
              job.structured_description?.fit && (
                <JobFitBlock fit={job.structured_description.fit} />
              )}

            {credentialSections.length > 0 && (
              <section>
                <h2 className="font-sans text-2xl font-bold text-ink">
                  Credentials that matter
                </h2>
                <div className="mt-4 space-y-5">
                  {credentialSections.map(({ label, items }) => (
                    <div key={label}>
                      <h3 className="font-mono text-xs uppercase tracking-widest text-secondary">
                        {label}
                      </h3>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {items.map((item) => (
                          <li
                            key={item}
                            className="border border-rule bg-surface px-2.5 py-1.5 font-mono text-xs text-ink"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {job.structured_description ? (
              [
                {
                  key: "qualifications",
                  label: "Required qualifications",
                  value: structuredText(
                    job.structured_description.qualifications,
                  ),
                },
                {
                  key: "about",
                  label: "About this role",
                  value: structuredText(job.structured_description.about),
                },
                {
                  key: "responsibilities",
                  label: "Responsibilities",
                  value: structuredText(
                    job.structured_description.responsibilities,
                  ),
                },
                {
                  key: "desired",
                  label: "Preferred qualifications",
                  value: structuredText(job.structured_description.desired),
                },
                {
                  key: "location_details",
                  label: "Location, schedule, and travel",
                  value: structuredText(
                    job.structured_description.location_details,
                  ),
                },
                {
                  key: "what_we_offer",
                  label: "What they offer",
                  value: structuredText(
                    job.structured_description.what_we_offer,
                  ),
                },
                {
                  key: "notices",
                  label: "Pay, eligibility, and equal opportunity",
                  value: structuredText(job.structured_description.notices),
                },
              ]
                .filter(({ value }) => value)
                .map(({ key, label, value }) => (
                  <JobDescriptionSection key={key} label={label}>
                    <JobDescriptionBlock text={value} />
                  </JobDescriptionSection>
                ))
            ) : job.description ? (
              <StructuredJobDescription
                description={job.description}
                companyName={job.company.name}
                jobTitle={job.title}
                location={job.location}
                categoryName={categoryInfo.name}
              />
            ) : (
              <p className="max-w-prose font-sans text-base leading-relaxed text-secondary">
                {job.company.name} is hiring a {job.title} in {job.location}.
                Use Apply to read the full posting on their careers site.
              </p>
            )}

            {isEmployerJob && job.application_type === "form" && (
              <section id="apply" className="border-t border-rule pt-8">
                <h2 className="mb-6 font-sans text-2xl font-bold text-ink">
                  Apply for {job.title}
                </h2>
                <ApplicationForm
                  jobId={job.slug}
                  jobTitle={job.title}
                  companyName={job.company.name}
                  defaultName={defaultName}
                  defaultEmail={defaultEmail}
                  signedIn={isAuthenticated}
                  storedResumeName={storedResumeName}
                />
              </section>
            )}

            <section className="jd-company">
              <h2>About {job.company.name}</h2>
              {job.company.description && <p>{job.company.description}</p>}
              <Link href={`/companies/${job.company.id}`}>
                View company <ArrowUpRight aria-hidden size={18} />
              </Link>
            </section>
            <FlagJobButton jobSlug={job.slug} />
          </article>
        </div>
        {relatedJobs.length > 0 && (
          <section className="crew-wrap jd-related">
            <h2>Related jobs</h2>
            <ul>
              {relatedJobs.map((j) => (
                <JobRow
                  key={j.id}
                  job={toJobListItem(j)}
                  logo={j.company.logo_url}
                />
              ))}
            </ul>
          </section>
        )}
        <section className="crew-alert">
          <div className="crew-wrap">
            <div>
              <h2>New roles every Monday.</h2>
              <a
                className="underline"
                href="https://www.facebook.com/groups/1086918477294291?utm_source=site&utm_medium=job_sidebar&utm_campaign=community"
              >
                Join the Facebook group for daily picks
              </a>
            </div>
            <JobAlertForm heading="Email address" description="" />
          </div>
        </section>
      </div>
    </>
  );
}

function StructuredJobDescription({
  description,
  companyName,
  jobTitle,
  location,
  categoryName,
}: {
  description: string;
  companyName: string;
  jobTitle: string;
  location: string;
  categoryName: string;
}) {
  const parsed = parseJobDescription(description);

  if (parsed.sections.length === 0) {
    return (
      <section>
        <h2 className="mb-4 font-sans text-2xl font-bold text-ink">
          About this role
        </h2>
        <p className="max-w-prose font-sans text-base leading-relaxed text-secondary">
          {parsed.overview ||
            `${companyName} is hiring a ${jobTitle} in ${location}. This is a ${categoryName.toLowerCase()} role.`}
        </p>
      </section>
    );
  }

  return (
    <div className="space-y-10">
      {parsed.overview && (
        <JobDescriptionSection label="About this role">
          <JobDescriptionBlock text={parsed.overview} />
        </JobDescriptionSection>
      )}
      {parsed.sections.map((section, index) => (
        <JobDescriptionSection
          key={index}
          label={formatSectionTitle(section.title)}
        >
          {section.type === "list" ? (
            <ul className="space-y-3">
              {section.content.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  className="flex items-start gap-3 font-sans text-base leading-relaxed text-secondary"
                >
                  <span
                    className="mt-[0.45rem] shrink-0 font-mono leading-none text-ink"
                    aria-hidden="true"
                  >
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <JobDescriptionBlock text={section.content.join("\n\n")} />
          )}
        </JobDescriptionSection>
      ))}
    </div>
  );
}
