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
  const initialVariant = requested >= 1 && requested <= 3 ? requested - 1 : 0;
  const jobs = getJobsForList().slice(0, 6).map((job) => ({
    id: job.id,
    slug: job.slug,
    title: job.title,
    company: job.company.name,
    location: job.location,
    category: job.category,
    salary: job.salary,
    postedAt: job.scraped_at,
  }));

  return <HomePrototype jobs={jobs} initialVariant={initialVariant} />;
}
