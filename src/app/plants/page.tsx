import Directory from "./Directory";
import { Skyline } from "./Skyline";
import "../crew.css";
import "./plants.css";

import Link from "next/link";
import { Metadata } from "next";
import plantsData from "@/data/plants.json";
import { US_STATES } from "@/lib/states";

export const metadata: Metadata = {
  title: "US Nuclear Power Plants Directory — Nuclear Hustle",
  description: `Every commercial nuclear power plant in the United States. Browse all ${plantsData.plants.length} plants by state, see operating status, and find open nuclear jobs.`,
  alternates: { canonical: "/plants" },
};

export default function PlantsPage() {
  const groups = US_STATES.map(({ name, code, slug }) => ({
    name,
    code,
    slug,
    plants: plantsData.plants
      .filter((p) => p.state === code)
      .map((p) => ({
        id: p.id,
        name: p.name,
        city: p.city,
        operator: p.operator,
        units: p.units.length,
        restarting: !!p.restarting,
      })),
  })).filter((s) => s.plants.length);
  return (
    <div className="crew fleet">
      <div className="plant-banner">
        <div className="crew-wrap">
          <div>
            <nav aria-label="Breadcrumb">
              <Link href="/">Home</Link> / Plants
            </nav>
            <h1>US nuclear power plants</h1>
            <p>
              {plantsData.plants.length} plants ·{" "}
              {plantsData.plants.reduce((n, p) => n + p.units.length, 0)}{" "}
              reactors · {groups.length} states
            </p>
          </div>
          <Skyline />
        </div>
      </div>
      <Directory groups={groups} />
      <p className="crew-wrap plant-credit">
        Plant data from the US Nuclear Regulatory Commission.{" "}
        <Link href="/outages">View the outage schedule →</Link>
      </p>
    </div>
  );
}
