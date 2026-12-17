import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import plantsData from "@/data/plants.json";
import { toJobListItem, getCompanyById } from "@/lib/data/static";
import { US_STATES } from "@/lib/states";
import { JobRow } from "@/components/home/JobRow";
import { getAllJobsByCompany } from "@/lib/data/employer";
import { Skyline } from "../Skyline";
import "../../crew.css";
import "../plants.css";
import { getFleetReadings, unitsForPlant } from "@/lib/outages/fleet";
import {
  confidenceLabel,
  cycleMonths,
  formatLongDate,
  formatWindow,
  outageTypeLabel,
} from "@/lib/outages/format";
import {
  getOutageSchedule,
  getPlantOutageHistory,
} from "@/lib/outages/schedule";
import { calendarDays } from "@/lib/outages/dates";
import { plantRollupLabel } from "@/lib/outages/unitState";
import {
  plantStatusBarClass,
  plantStatusLabel,
  plantStatusTextClass,
} from "@/lib/plants/statusUi";
import { OPERATOR_TO_COMPANY } from "@/lib/plants/operators";

export const revalidate = 3600;

export async function generateStaticParams() {
  return plantsData.plants.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plant = plantsData.plants.find((p) => p.id === slug);
  if (!plant) return {};

  const unitCount = plant.units.length;
  const stateInfo = US_STATES.find((s) => s.code === plant.state);
  const stateName = stateInfo?.name ?? plant.state;
  const title = `${plant.name} nuclear plant: outages, status and jobs | Nuclear Hustle`;
  const description = `${plant.name} is a ${unitCount}-unit nuclear power plant in ${plant.city}, ${stateName}, operated by ${plant.operator}. Refueling outages, reactor status, and jobs with ${plant.operator}.`;
  const url = `/plants/${slug}`;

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
      locale: "en_US",
      images: [
        { url: "/opengraph-image", width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@nuclearhustle",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function PlantPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plant = plantsData.plants.find((p) => p.id === slug);
  if (!plant) notFound();

  const readings = await getFleetReadings();
  const reportDate = readings.reportDate;

  const isRestarting = (plant as { restarting?: boolean }).restarting === true;
  const units = unitsForPlant(plant.units, readings, isRestarting);

  const knownUnits = units.filter((u) => u.power !== null);
  const avgPower =
    knownUnits.length > 0
      ? Math.round(
          knownUnits.reduce((s, u) => s + u.power!, 0) / knownUnits.length,
        )
      : null;

  const rollupLabel = plantRollupLabel(units);
  const schedule = await getOutageSchedule();
  const plantUnits =
    schedule?.units.filter((unit) => unit.plantSlug === plant.id) ?? [];
  const history = await getPlantOutageHistory(
    plantUnits.map((unit) => unit.unitId),
  );

  const stateInfo = US_STATES.find((s) => s.code === plant.state);
  const companyId = OPERATOR_TO_COMPANY[plant.operator];
  const company = companyId ? getCompanyById(companyId) : undefined;

  const allJobs = companyId ? await getAllJobsByCompany(companyId) : [];
  const local = allJobs.filter((j) => j.state === stateInfo?.slug);
  // A matching city is a useful lead, but does not confirm the work site.
  const sameCity = (job: (typeof local)[number]) =>
    job.location.split(",")[0].trim().toLowerCase() ===
    plant.city.trim().toLowerCase();
  local.sort((a, b) => Number(sameCity(b)) - Number(sameCity(a)));
  const jobs = (local.length ? local : allJobs).slice(0, 6);
  const siblings = plantsData.plants.filter(
    (p) => p.state === plant.state && p.id !== plant.id,
  );
  const stateName = stateInfo?.name ?? plant.state;
  return (
    <div className="crew fleet">
      <div className="plant-banner">
        <div className="crew-wrap">
          <div>
            <nav aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <Link href="/plants">Plants</Link> /{" "}
              {plant.name}
            </nav>
            <h1>{plant.name}</h1>
            <p>
              {plant.city}, {stateName} · {plant.operator} ·{" "}
              {plant.units.length}{" "}
              {plant.units.length === 1 ? "reactor" : "reactors"}
            </p>
          </div>
          <Skyline />
        </div>
      </div>
      <nav className="crew-wrap plant-nav" aria-label="On this page">
        <a href="#jobs">Jobs ↓</a>
        <a href="#reactors">Reactors ↓</a>
        <a href="#outages">Outages ↓</a>
      </nav>
      <div className="crew-wrap plant-body">
        <div>
          <section id="jobs">
            <h2>Jobs with {plant.operator}</h2>
            {jobs.length ? (
              <>
                <p>
                  {local.length
                    ? "Showing " +
                      stateName +
                      " roles. Check each listing for the work site."
                    : "No matching roles in " +
                      stateName +
                      ". Showing jobs across the company."}
                </p>
                <ul>
                  {jobs.map((job) => (
                    <JobRow
                      key={job.slug}
                      job={toJobListItem(job)}
                      logo={company?.logo_url}
                    />
                  ))}
                </ul>
              </>
            ) : (
              <p>No jobs listed for this operator right now.</p>
            )}
            <div className="plant-links">
              {stateInfo && (
                <Link href={"/jobs/" + stateInfo.slug}>
                  All {stateName} jobs →
                </Link>
              )}
              {company && (
                <Link href={"/companies/" + company.id}>
                  {plant.operator} profile and jobs →
                </Link>
              )}
            </div>
          </section>
          <section id="outages" className="scroll-mt-4">
            <h2>Outages</h2>
            {plantUnits.length === 0 ? (
              <p className="font-sans text-sm text-secondary">
                Outage history is not loaded for this plant yet.
              </p>
            ) : (
              <div className="flex flex-col gap-8">
                {plantUnits.map((unit) => {
                  const rows = history.get(unit.unitId) ?? [];
                  return (
                    <div key={unit.unitId} className="border border-rule">
                      <div className="flex flex-col gap-2 border-b border-rule px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="font-sans text-base font-semibold text-ink">
                          {unit.unitLabel}
                        </p>
                        <p
                          className={`font-mono text-xs font-bold ${plantStatusTextClass(unit.state)}`}
                        >
                          {plantStatusLabel(unit.state)}
                          {unit.current?.type === "refueling" &&
                          unit.current.dayOfOutage
                            ? ` · Day ${unit.current.dayOfOutage}${
                                unit.current.expectedReturn
                                  ? ` of ~${calendarDays(unit.current.startDate, unit.current.expectedReturn)}`
                                  : ""
                              }`
                            : ""}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
                        <div className="px-5 py-4">
                          <p className="font-mono text-xs uppercase tracking-widest text-secondary">
                            Last refueling
                          </p>
                          <p className="mt-1 font-sans text-sm text-ink">
                            {unit.lastRefueling
                              ? `${formatLongDate(unit.lastRefueling.startDate)}${unit.lastRefueling.endDate ? ` to ${formatLongDate(unit.lastRefueling.endDate)}` : ""}${unit.lastRefueling.durationDays ? `, ${unit.lastRefueling.durationDays} days` : ""}`
                              : "None on record"}
                          </p>
                        </div>
                        <div className="px-5 py-4">
                          <p className="font-mono text-xs uppercase tracking-widest text-secondary">
                            Estimated next window
                          </p>
                          <p className="mt-1 font-sans text-sm text-ink">
                            {unit.current?.type === "refueling"
                              ? "In outage now"
                              : unit.forecast?.dueNow
                                ? "Due now"
                                : unit.forecast
                                  ? formatWindow(
                                      unit.forecast.windowStart,
                                      unit.forecast.windowEnd,
                                    )
                                  : "No forecast"}
                          </p>
                          <p className="mt-1 font-mono text-xs text-secondary">
                            {unit.cycleDays
                              ? `${cycleMonths(unit.cycleDays)} month cycle`
                              : "Default 18 month cycle"}
                            {unit.forecast
                              ? ` · ~${unit.forecast.durationDays} days · ${confidenceLabel(unit.forecast.confidence)}`
                              : ""}
                          </p>
                        </div>
                      </div>
                      {rows.length > 0 && (
                        <table className="w-full border-t border-rule text-left">
                          <caption className="sr-only">
                            Last outages for {unit.unitLabel}
                          </caption>
                          <thead>
                            <tr className="border-b border-rule">
                              {["Type", "Started", "Ended", "Days"].map(
                                (label) => (
                                  <th
                                    key={label}
                                    className="px-5 py-2 font-mono text-xs uppercase tracking-widest text-secondary"
                                  >
                                    {label}
                                  </th>
                                ),
                              )}
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((row) => (
                              <tr
                                key={`${row.startDate}-${row.type}`}
                                className="border-b border-rule last:border-b-0"
                              >
                                <td className="px-5 py-2 font-sans text-sm text-ink">
                                  {outageTypeLabel(row.type)}
                                </td>
                                <td className="px-5 py-2 font-mono text-xs text-ink">
                                  {formatLongDate(row.startDate)}
                                </td>
                                <td className="px-5 py-2 font-mono text-xs text-ink">
                                  {row.endDate
                                    ? formatLongDate(row.endDate)
                                    : "Ongoing"}
                                </td>
                                <td className="px-5 py-2 font-mono text-xs text-ink">
                                  {row.durationDays ?? "n/a"}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <Link href="/outages">Full outage schedule →</Link>
        </div>
        <aside>
          <section id="reactors">
            <h2>Reactor output</h2>
            {rollupLabel === "No data" ? (
              <p>Output readings are unavailable for this report.</p>
            ) : (
              <strong>{rollupLabel}</strong>
            )}
            {avgPower !== null && (
              <p>{avgPower}% average across reporting units</p>
            )}
            {reportDate && <p>NRC report · {reportDate.split(" ")[0]}</p>}
            {units.map((u) => (
              <div key={u.nrcName} className="plant-unit">
                <div>
                  <strong>{u.nrcName}</strong>
                  <span>
                    {u.power === null
                      ? plantStatusLabel(u.state)
                      : u.power + "%"}
                  </span>
                </div>
                {u.power !== null && (
                  <div aria-hidden className="plant-meter">
                    <div
                      className={plantStatusBarClass(u.state)}
                      style={{ width: Math.min(u.power, 100) + "%" }}
                    />
                  </div>
                )}
                {u.power !== null && plantStatusLabel(u.state)}
              </div>
            ))}
            {isRestarting && (
              <p>
                This plant is returning to commercial operation and may be
                missing from the NRC feed.
              </p>
            )}
          </section>
          {siblings.length > 0 && (
            <section>
              <h2>More in {stateName}</h2>
              {siblings.map((p) => (
                <Link
                  className="plant-sibling"
                  key={p.id}
                  href={"/plants/" + p.id}
                >
                  {p.name} →<small>{p.operator}</small>
                </Link>
              ))}
            </section>
          )}
          {company?.description && (
            <section>
              <h2>About {plant.operator}</h2>
              <p>{company.description}</p>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
