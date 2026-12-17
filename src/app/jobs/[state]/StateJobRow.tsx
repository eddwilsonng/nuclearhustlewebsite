"use client";

import { JobRow } from "@/components/home/JobRow";
import { SaveJobButton } from "@/components/job/SaveJobButton";
import { rememberResults } from "@/components/job/ResultsLink";
import type { JobListItem } from "@/lib/types";

export function StateJobRow({ job, logo, field, featured }: {
  job: JobListItem;
  logo?: string | null;
  field?: string;
  featured: boolean;
}) {
  return (
    <JobRow
      job={job}
      logo={logo}
      field={field}
      inFeaturedSection={featured}
      onNavigate={() => rememberResults(job.slug)}
      action={<SaveJobButton jobSlug={job.slug} jobId={job.id} />}
    />
  );
}
