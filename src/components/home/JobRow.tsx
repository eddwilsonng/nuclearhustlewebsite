import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CompanyMark } from "@/components/CompanyMark";
import { companyInitials, companyLogoSrc } from "@/lib/companies/logos";
import { getPostedLabel } from "@/lib/jobs/dates";
import { isLiveFeatured } from "@/lib/jobs/sort";
import { formatSalary } from "@/lib/salary";
import type { JobListItem } from "@/lib/types";

export function JobRow({
  job,
  field,
  logo,
  action,
  onNavigate,
  inFeaturedSection = false,
}: {
  job: JobListItem;
  field?: string;
  inFeaturedSection?: boolean;
  onNavigate?: () => void;
  action?: React.ReactNode;
  logo?: string | null;
}) {
  const src = companyLogoSrc({ ...job.company, logo_url: logo });
  const salary = formatSalary(job.salary);
  return (
    <li className={action ? "jb-row" : undefined}>
      <Link
        onNavigate={onNavigate}
        className="crew-job"
        prefetch={false}
        href={"/job/" + job.slug}
      >
        <span className="crew-mark" aria-hidden="true">
          {src ? (
            <CompanyMark
              width={44}
              height={44}
              src={src}
              className="size-full object-contain"
            />
          ) : (
            companyInitials(job.company.name)
          )}
        </span>
        <div className="crew-title">
          {inFeaturedSection ? (
            <span className="sr-only">Featured job · </span>
          ) : (
            isLiveFeatured(job) && (
              <span className="crew-feature">Featured</span>
            )
          )}
          <strong>{job.title}</strong>
          <span>{job.company.name}</span>
        </div>
        <time dateTime={job.scraped_at}>{getPostedLabel(job.scraped_at)}</time>
        <span className="crew-location">
          {job.location}
          {field && <span> · {field}</span>}
        </span>
        {salary && <span className="crew-pay">{salary}</span>}
        {!action && <ArrowUpRight aria-hidden size={22} />}
      </Link>
      {action}
    </li>
  );
}
