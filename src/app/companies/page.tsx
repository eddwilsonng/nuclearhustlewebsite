import { Metadata } from "next";
import Link from "next/link";
import { getPlantsByCompany, getCompanyById } from "@/lib/data/static";
import { getAllCompanies, getAllJobs } from "@/lib/data/employer";
import { companyLogoSrc } from "@/lib/companies/logos";
import Directory from "./Directory";
import "../crew.css";
import "./companies.css";

export const metadata: Metadata = {
  title: "Nuclear Power Companies - Employers | Nuclear Hustle",
  description:
    "Browse nuclear power companies hiring in the United States. Find job opportunities at major nuclear plant operators.",
  alternates: { canonical: "/companies" },
};

export default async function CompaniesPage() {
  const [companies, jobs] = await Promise.all([
    getAllCompanies(),
    getAllJobs(),
  ]);

  const jobCounts = new Map<string, number>();
  for (const job of jobs) {
    jobCounts.set(job.company_id, (jobCounts.get(job.company_id) || 0) + 1);
  }

  const companiesWithStats = companies
    .map((company) => ({
      id: company.id,
      name: company.name,
      plants: getPlantsByCompany(company.id).length,
      isDirectEmployer: !getCompanyById(company.id),
      jobCount: jobCounts.get(company.id) || 0,
      logo: companyLogoSrc(company),
    }))
    .sort((a, b) => b.jobCount - a.jobCount);

  return (
    <div className="crew employers">
      <div className="employer-banner">
        <div className="crew-wrap">
          <nav aria-label="Breadcrumb">
            <Link href="/">Home</Link> / Companies
          </nav>
          <h1>Nuclear power companies</h1>
          <p>{companies.length} employers across the US nuclear industry.</p>
        </div>
      </div>
      <Directory companies={companiesWithStats} />
    </div>
  );
}
