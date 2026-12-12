"use client";

import { useMemo, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, Star, X } from "lucide-react";
import { normalizeStateSlug, type StateInfo } from "@/lib/states";
import { locationMatcher } from "@/lib/jobs/locationMatcher";
import type { JobListItem, Company } from "@/lib/types";
import { getCategoryInfo } from "@/lib/categorize";
import { isLiveFeatured, orderByFeaturedThenNewest } from "@/lib/jobs/sort";
import {
  getPageNavItems,
  getTotalPages,
  JOBS_PAGE_SIZE,
  parsePageParam,
} from "@/lib/jobs/pagination";
import { formatSalary } from "@/lib/salary";
import { rememberResults } from "./job/ResultsLink";
import { JobRow } from "./home/JobRow";
import { JobSearch } from "./home/JobSearch";
import { SaveJobButton } from "./job/SaveJobButton";
import { JobAlertForm } from "./JobAlertForm";

export function JobList({
  jobs,
  companies,
  states,
}: {
  jobs: (JobListItem & { state: string | null })[];
  companies: Company[];
  states: StateInfo[];
}) {
  const params = useSearchParams();
  const q = params.get("q")?.trim() || "",
    location = params.get("location")?.trim() || "";
  const stateSlug = normalizeStateSlug(location);
  const selectedState = states.find((s) => s.slug === stateSlug);
  const company = params.get("company"),
    role = params.get("role"),
    pay = params.get("pay") === "listed" ? "listed" : null;
  const toggle = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const employers = useMemo(
    () => new Map(companies.map((c) => [c.id, c])),
    [companies],
  );
  const categories = useMemo(
    () =>
      Array.from(new Set(jobs.map((j) => j.category))).map((id) => ({
        id,
        name: getCategoryInfo(id).name,
      })),
    [jobs],
  );
  const candidates = useMemo(() => {
    const term = q.toLowerCase();
    return orderByFeaturedThenNewest(
      jobs.filter(
        (j) =>
          (!company || j.company_id === company) &&
          (!pay || formatSalary(j.salary)) &&
          (!term ||
            [j.title, j.company.name, j.location].some((t) =>
              t.toLowerCase().includes(term),
            )),
      ),
    );
  }, [jobs, company, pay, q]);
  const byState = new Map<string, number>();
  for (const job of candidates) {
    if (job.state && (!role || job.category === role))
      byState.set(job.state, (byState.get(job.state) || 0) + 1);
  }
  const local = locationMatcher(location);
  const matches = location
    ? candidates.filter((job) =>
        stateSlug ? job.state === stateSlug : local(job.location),
      )
    : candidates;
  const counts = new Map<string, number>();
  for (const job of matches)
    counts.set(job.category, (counts.get(job.category) || 0) + 1);
  const results = role ? matches.filter((j) => j.category === role) : matches;
  const pages = getTotalPages(results.length);
  const page = Math.min(pages, parsePageParam(params.get("page") || undefined));
  const [extra, setExtra] = useState({ key: "", count: 0 });
  const key = params.toString();
  const start = (page - 1) * JOBS_PAGE_SIZE,
    end = Math.min(
      start + JOBS_PAGE_SIZE + (key === extra.key ? extra.count : 0),
      results.length,
    );
  const visible = results.slice(start, end);
  const featured = visible.filter((j) => isLiveFeatured(j));
  const chips = [
    ["q", q],
    ["location", selectedState?.name || location],
    ["role", categories.find((c) => c.id === role)?.name || role],
    ["company", employers.get(company || "")?.name || company],
    ["pay", pay && "Salary listed"],
  ].filter((entry): entry is [string, string] => !!entry[1]);
  function url(name: string, value: string) {
    const next = new URLSearchParams(params);
    next.delete("page");
    if (value) next.set(name, value);
    else next.delete(name);
    return next.size ? "/jobs?" + next : "/jobs";
  }
  function update(name?: string, value = "") {
    window.history.pushState(null, "", name ? url(name, value) : "/jobs");
    setExtra({ key: "", count: 0 });
  }
  function row(job: JobListItem) {
    return (
      <JobRow
        key={job.id}
        onNavigate={() => rememberResults(job.slug)}
        job={job}
        logo={employers.get(job.company_id)?.logo_url}
        field={
          job.category === "other"
            ? undefined
            : getCategoryInfo(job.category).name
        }
        action={<SaveJobButton jobSlug={job.slug} jobId={job.id} />}
      />
    );
  }
  const number = (n: number) => n.toLocaleString("en-US");
  return (
    <>
      <section className="crew-poster" aria-label="Search nuclear jobs">
        <div className="crew-wrap">
          <h1>All nuclear jobs</h1>
          <Image
            src="/crew/helmet.svg"
            alt=""
            width={480}
            height={360}
            unoptimized
            priority
          />
          <JobSearch
            key={JSON.stringify([q, location])}
            states={states.map((s) => s.name)}
            q={q}
            location={location}
            filters={{ role, company, pay }}
          />
        </div>
      </section>
      <div className="crew-wrap jb-grid">
        <aside aria-label="Job filters" className={expanded ? "jb-open" : ""}>
          <h2>Filters</h2>
          <button
            ref={toggle}
            className="jb-toggle"
            aria-expanded={expanded}
            aria-controls="job-filters"
            onClick={() => setExpanded(!expanded)}
          >
            <SlidersHorizontal size={17} />
            {expanded ? "Hide filters" : "Filters"}
          </button>
          <div id="job-filters">
            <label>
              State
              <select
                aria-label="State"
                value={selectedState?.name || location}
                onChange={(e) => update("location", e.target.value)}
              >
                <option value="">All states</option>
                {location && !selectedState && (
                  <option value={location}>{location}</option>
                )}
                {states.map((state) => (
                  <option key={state.slug} value={state.name}>
                    {state.name} ({number(byState.get(state.slug) || 0)})
                  </option>
                ))}
              </select>
            </label>
            <label>
              Company
              <select
                value={company || ""}
                onChange={(e) => update("company", e.target.value)}
              >
                <option value="">All companies</option>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <input
                type="checkbox"
                checked={!!pay}
                onChange={(e) =>
                  update("pay", e.target.checked ? "listed" : "")
                }
              />
              Salary listed
            </label>
            <fieldset>
              <legend>Role</legend>
              {[{ id: "", name: "All roles" }, ...categories].map((c) => (
                <label key={c.id}>
                  <input
                    type="radio"
                    name="category"
                    value={c.id}
                    checked={c.id === (role || "")}
                    onChange={() => update("role", c.id)}
                  />
                  {c.name}
                  <span>
                    {number(c.id ? counts.get(c.id) || 0 : matches.length)}
                  </span>
                </label>
              ))}
            </fieldset>
            <button
              className="crew-action"
              onClick={() => {
                setExpanded(false);
                toggle.current?.focus({ preventScroll: true });
                toggle.current
                  ?.closest("aside")
                  ?.scrollIntoView({ block: "start" });
              }}
            >
              Show results ({number(results.length)})
            </button>
          </div>
        </aside>
        <section className="crew-results" aria-label="Search results">
          <div className="jb-heading">
            <h2 aria-live="polite">
              {number(results.length)} {results.length === 1 ? "job" : "jobs"}
            </h2>
            {!!results.length && (
              <span>
                {number(start + 1)}–{number(end)} of {number(results.length)}
              </span>
            )}
          </div>
          {!!chips.length && (
            <div className="jb-chips">
              {chips.map(([name, label]) => (
                <button
                  key={name}
                  aria-label={"Remove " + label}
                  onClick={() => update(name)}
                >
                  {label}
                  <X size={16} />
                </button>
              ))}
              <button onClick={() => update()}>Clear all</button>
            </div>
          )}
          {!!featured.length && (
            <section className="crew-spotlight">
              <div className="crew-promotion">
                <h3>
                  <Star size={19} fill="currentColor" />
                  Featured jobs
                </h3>
                <Link href="/pricing">Feature a job</Link>
              </div>
              <ul>{featured.map(row)}</ul>
            </section>
          )}
          <ul aria-label="Latest jobs">
            {visible.slice(featured.length).map(row)}
          </ul>
          {!results.length && (
            <div className="jb-empty">
              <h3>No matching jobs</h3>
              <p>Try a broader title or remove a filter.</p>
              <button onClick={() => update()}>View all jobs</button>
              <p>Get the Monday job digest</p>
              <JobAlertForm />
            </div>
          )}
          {end < results.length && (
            <button
              className="crew-action jb-more"
              onClick={() => setExtra({ key, count: end - start })}
            >
              Load {Math.min(results.length - end, JOBS_PAGE_SIZE)} more jobs
            </button>
          )}
          {pages > 1 && (
            <nav className="jb-pages" aria-label="Job listing pages">
              {getPageNavItems(page, pages).map((n, i) =>
                n ? (
                  <Link
                    prefetch={false}
                    key={n}
                    href={url("page", n === 1 ? "" : String(n))}
                    aria-current={n === page ? "page" : undefined}
                  >
                    {n}
                  </Link>
                ) : (
                  <span key={"gap" + i}>…</span>
                ),
              )}
            </nav>
          )}
        </section>
      </div>
    </>
  );
}
