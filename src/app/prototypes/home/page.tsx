import type { Metadata } from "next";
import { getJobsForList } from "@/lib/data/static";
import { HomePrototype } from "./HomePrototype";
import "./prototype.css";

export const metadata: Metadata = {
  title: "Homepage design prototypes | Nuclear Hustle",
  robots: { index: false, follow: false },
};

export default async function HomePrototypePage({
  searchParams,
}: {
  searchParams: Promise<{ v?: string }>;
}) {
  const requested = Number((await searchParams).v);
  const initialVariant =
    Number.isInteger(requested) && requested >= 1 && requested <= 3
      ? requested - 1
      : 0;
  const listed = getJobsForList();
  const jobs = [
    {
      id: "worst-case-title",
      slug: "senior-instrumentation-control-engineer-braceville-illinois",
      title:
        "I&C/Electrical/Instrumentation Engineer, Reactor Protection and Outage Support",
      company: "Constellation Energy Generation",
      location: "Braceville, Illinois",
      category: "engineering",
      salary: {
        min: 128400,
        max: 186500,
        period: "year" as const,
        source: "structured" as const,
      },
      postedAt: new Date().toISOString(),
    },
    ...listed.slice(0, 5).map((job) => ({
      id: job.id,
      slug: job.slug,
      title: job.title,
      company: job.company.name,
      location: job.location,
      category: job.category,
      salary: job.salary,
      postedAt: job.scraped_at,
    })),
  ];

  return (
    <HomePrototype
      jobs={jobs}
      total={listed.length}
      initialVariant={initialVariant}
    />
  );
}
