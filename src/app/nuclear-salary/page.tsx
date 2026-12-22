import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { JobAlertForm } from "@/components/JobAlertForm";
import { getActiveCategories, getActiveStates } from "@/lib/data/static";
import { getListingSalarySnapshot } from "@/lib/salaryGuide";
import { generateFaqSchema } from "@/lib/seo/schema";
import { Citation, HistoryPlot, StateTable } from "./Controls";
import { questions } from "./questions";
import { roles, series, states, usd, workbook, years } from "./wages";
import "@/app/crew.css";
import "./report.css";
const SALARY_TITLE =
  "Nuclear Salary Report 2026: What Nuclear Jobs Actually Pay | Nuclear Hustle";
const SALARY_DESCRIPTION =
  "Real salary data from BLS OEWS 2025. Nuclear engineer median $134k, ranging $93k–$196k (10th–90th pct). Pay by role, state breakdown, and 5-year trend.";
const SALARY_PATH = "/nuclear-salary";
const SALARY_IMAGE = "/nuclear-salary/opengraph-image";

export const metadata: Metadata = {
  title: SALARY_TITLE,
  description: SALARY_DESCRIPTION,
  alternates: { canonical: SALARY_PATH },
  openGraph: {
    title: SALARY_TITLE,
    description: SALARY_DESCRIPTION,
    url: SALARY_PATH,
    type: "website",
    siteName: "Nuclear Hustle",
    locale: "en_US",
    images: [
      { url: SALARY_IMAGE, width: 1200, height: 630, alt: SALARY_TITLE },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@nuclearhustle",
    title: SALARY_TITLE,
    description: SALARY_DESCRIPTION,
    images: [SALARY_IMAGE],
  },
};

const national = roles[0].median;
const fields = ["p10", "p25", "median", "p75", "p90"] as const;
const labels = ["10th", "25th", "Median", "75th", "90th"];
const fmt = (n: number) => n.toLocaleString("en-US");
const link = "https://www.nuclearhustle.com" + SALARY_PATH;
type Cell = string | number | null;

function DataTable({
  id,
  title,
  source,
  url,
  csv,
  children,
}: {
  id: string;
  title: string;
  source: string;
  url: string;
  csv: Cell[][];
  children: ReactNode;
}) {
  const text = csv
    .map((row) =>
      row
        .map((value) => {
          const field = String(value ?? "Unavailable");
          return /[",\r\n]/.test(field)
            ? '"' + field.replaceAll('"', '""') + '"'
            : field;
        })
        .join(","),
    )
    .join("\r\n");
  const citation = [
    "Nuclear Hustle, Nuclear Salary Guide (2026 edition)",
    title,
    link + "#" + id,
    source,
    url.startsWith("#") ? link + url : url,
  ].join(". ");
  return (
    <div id={id} className="tablebox">
      {children}
      <div className="credits">
        <span>
          Source · <a href={url}>{source}</a>
        </span>
        <div>
          <Citation text={citation} />
          <a href={"#" + id}>Table link</a>
          <a
            download={"nuclear-hustle-" + id + ".csv"}
            href={"data:text/csv;charset=utf-8," + encodeURIComponent(text)}
          >
            CSV ↓
          </a>
        </div>
      </div>
    </div>
  );
}
function RoleHeaders() {
  return roles.map((role) => (
    <th scope="col" key={role.soc}>
      <span className="long">{role.name.slice(0, -role.short.length)}</span>
      {role.short.toLowerCase()}
    </th>
  ));
}
function RolePay() {
  const title =
    "US nuclear wages by occupation and percentile · May 2025 (USD)";
  const pos = (n: number) => (n - 50000) / 1500 + "%";
  return (
    <section id="by-role" className="chart">
      <div className="wrap">
        <div className="row">
          <h2>Pay by role</h2>
          <span className="muted">US annual wages · BLS, May 2025</span>
        </div>
        <p className="intro">
          The middle half of nuclear engineers earned {usd(roles[0].p25)} to{" "}
          {usd(roles[0].p75)}. Reactor operators had a narrower spread, from{" "}
          {usd(roles[1].p25)} to {usd(roles[1].p75)}.
        </p>
        <div className="legend">
          <span>
            <i />
            10th–90th percentile
          </span>
          <span>
            <i />
            Middle 50%
          </span>
          <span>
            <i />
            Median
          </span>
        </div>
        <div className="tracks">
          {roles.map((r) => (
            <div
              className="track"
              key={r.soc}
              id={r.name.toLowerCase().replaceAll(" ", "-")}
            >
              <div>
                <h3>{r.name}</h3>
                <small>
                  SOC {r.soc} · {fmt(r.jobs)} US jobs
                </small>
              </div>
              <div aria-hidden="true">
                <div className="band">
                  <i
                    style={{
                      left: pos(r.p10),
                      width: (r.p90 - r.p10) / 1500 + "%",
                    }}
                  />
                  <i
                    style={{
                      left: pos(r.p25),
                      width: (r.p75 - r.p25) / 1500 + "%",
                    }}
                  />
                  <i className="pin" style={{ left: pos(r.median) }} />
                </div>
                <div className="labels">
                  {[50, 80, 110, 140, 170, 200].map((n) => (
                    <span key={n}>${n}k</span>
                  ))}
                </div>
              </div>
              <div className="number">
                <small>Median</small>
                {usd(r.median)}
              </div>
            </div>
          ))}
        </div>
        <p className="muted">
          Nuclear engineers design equipment and systems. Operators control
          reactors, and technicians support research and radiation monitoring.
          The median divides earners in half. The 10th percentile means 10%
          earned less than that amount. These figures include all experience
          levels.
        </p>
        <DataTable
          id="percentiles"
          title={title}
          source="BLS OEWS, May 2025 national estimates (ZIP)"
          url={workbook(2025)}
          csv={[
            [
              "US occupation",
              "SOC",
              "May",
              "Estimated jobs",
              ...labels.map((l) => l + " USD"),
            ],
            ...roles.map((r) => [
              r.name,
              r.soc,
              2025,
              r.jobs,
              ...fields.map((f) => r[f]),
            ]),
          ]}
        >
          <table>
            <caption>{title}</caption>
            <thead>
              <tr>
                <th scope="col">Percentile</th>
                <RoleHeaders />
              </tr>
            </thead>
            <tbody>
              {fields.map((f, i) => (
                <tr key={f}>
                  <th scope="row">{labels[i]}</th>
                  {roles.map((r) => (
                    <td key={r.soc}>{usd(r[f])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </DataTable>
      </div>
    </section>
  );
}
function Geography() {
  const title = "Nuclear engineers · May 2025 annual medians (USD)";
  return (
    <section id="by-state">
      <div className="wrap">
        <span className="kicker">Geography / SOC 17-2161</span>
        <h2>Nuclear engineer pay by state</h2>
        <p className="intro">
          California had the highest published state median at <b>$172,400</b>,
          $38,430 above the US median. The District of Columbia was higher at
          $195,190. The US median was <b>{usd(national)}</b>. These estimates
          don’t account for local living costs.
        </p>
        <DataTable
          id="state-wages"
          title={title}
          url={workbook(2025, "st")}
          source="BLS OEWS, May 2025 state estimates (ZIP)"
          csv={[
            [
              "Area",
              "Occupation",
              "May",
              "Annual median USD",
              "Difference from US median USD",
              "US median USD",
            ],
            ...states.map((s) => [
              s.area,
              roles[0].name,
              2025,
              s.median,
              s.median === null ? null : s.median - national,
              national,
            ]),
          ]}
        >
          <StateTable />
        </DataTable>
        <p className="muted">
          All 20 states and DC in the occupation extract are shown. BLS did not
          publish medians for Ohio and Tennessee. Other states have no row in
          this release. A missing figure does not mean zero pay.
        </p>
      </div>
    </section>
  );
}
function History() {
  const title =
    "US median annual nuclear wages by occupation · 2021–2025 (USD)";
  return (
    <section id="growth">
      <div className="wrap">
        <div className="grid">
          <div>
            <span className="kicker">US annual estimates / 2021–2025</span>
            <h2>Five years of pay</h2>
            <p className="intro">
              The US median for reactor operators rose from {usd(series[1][0])}{" "}
              in 2021 to {usd(roles[1].median)} in 2025. That’s a 17.9% increase
              before inflation, the largest percentage change among the three
              occupations.
            </p>
          </div>
          <HistoryPlot />
        </div>
        <DataTable
          id="annual"
          title={title}
          source="BLS OEWS, national releases 2021–2025"
          url="https://www.bls.gov/oes/tables.htm"
          csv={[
            ["May", ...roles.map((r) => r.name + " USD")],
            ...years.map((y, i) => [y, ...series.map((s) => s[i])]),
          ]}
        >
          <table>
            <caption>{title}</caption>
            <thead>
              <tr>
                <th scope="col">May</th>
                <RoleHeaders />
              </tr>
            </thead>
            <tbody>
              {years.map((y, i) => (
                <tr key={y}>
                  <th scope="row">{y}</th>
                  {series.map((s, j) => (
                    <td key={roles[j].soc}>{usd(s[i])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </DataTable>
        <p className="muted">
          Each estimate combines overlapping survey periods. Use the figures as
          broad comparisons across years. They cannot tell you how much an
          individual worker’s pay changed.
        </p>
      </div>
    </section>
  );
}
function Advertised() {
  const {
    asOfLabel,
    publishedCount,
    disclosingCount,
    ranges,
    topEmployer,
    uncategorizedCount,
  } = getListingSalarySnapshot();
  const rows = ranges.filter((r) => r.reliable);
  const thin = ranges.filter((r) => !r.reliable);
  const title =
    "Median advertised minimum, midpoint and maximum · Annual USD, rounded to thousands";
  return (
    <section id="posted-pay">
      <div className="wrap">
        <span className="kicker">Nuclear Hustle / {asOfLabel} snapshot</span>
        <h2>What employers advertised</h2>
        <p className="intro">
          {fmt(disclosingCount)} of {fmt(publishedCount)} postings disclosed
          pay.{" "}
          {topEmployer && (
            <>
              {topEmployer.name} accounted for {fmt(topEmployer.count)} of those
              listings ({topEmployer.share}%).{" "}
            </>
          )}
          These broad job categories include multiple occupations, so their
          advertised pay can differ from BLS wages.
        </p>
        {rows.length ? (
          <DataTable
            id="listing-ranges"
            title={title}
            url="#posting-method"
            source={"Nuclear Hustle job index, " + asOfLabel}
            csv={[
              [
                "Snapshot",
                "Category",
                "Ads",
                "Median minimum USD",
                "Median midpoint USD",
                "Median maximum USD",
              ],
              ...rows.map((r) => [
                asOfLabel,
                r.label,
                r.n,
                r.lowK * 1000,
                r.medianK * 1000,
                r.highK * 1000,
              ]),
            ]}
          >
            <table>
              <caption>{title}</caption>
              <thead>
                <tr>
                  {["Category", "Ads", "Low", "Midpoint", "High"].map((n) => (
                    <th scope="col" key={n}>
                      {n}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.category}>
                    <th scope="row">{r.label}</th>
                    <td>{fmt(r.n)}</td>
                    <td>${r.lowK}k</td>
                    <td>${r.medianK}k</td>
                    <td>${r.highK}k</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DataTable>
        ) : (
          <p>No category has four listings with pay in this snapshot.</p>
        )}
        <p className="muted">
          Listings without a role category excluded from the table:{" "}
          {fmt(uncategorizedCount)}.{" "}
          {thin.length > 0 && (
            <>
              Below four listings:{" "}
              {thin.map((r) => r.label + " (" + r.n + ")").join(", ")}.{" "}
            </>
          )}
          Small samples are particularly sensitive to individual listings.
        </p>
      </div>
    </section>
  );
}
function Notes() {
  return (
    <>
      <section id="faq">
        <div className="wrap">
          <h2>Nuclear salary questions</h2>
          {questions.map(({ question, answer }, i) => (
            <details key={question} open={i === 0} id={"question-" + (i + 1)}>
              <summary>{question}</summary>
              <div className="inside">{answer}</div>
            </details>
          ))}
        </div>
      </section>
      <section id="methodology">
        <div className="wrap">
          <h2 id="methodology-heading">Sources and methods</h2>
          <div className="notes">
            <div>
              <h3>Occupation and state wages</h3>
              <p>
                We used the US Bureau of Labor Statistics{" "}
                <a href="https://www.bls.gov/oes/tables.htm">
                  Occupational Employment and Wage Statistics
                </a>{" "}
                workbooks for nuclear engineers (17-2161), nuclear power reactor
                operators (51-8011) and nuclear technicians (19-4051). Wages
                cover all industries. Employment counts are estimates of jobs
                held.
              </p>
              <p>
                National workbooks (ZIP)
                {years.map((y) => (
                  <span key={y}>
                    {" "}
                    · <a href={workbook(y)}>{y}</a>
                  </span>
                ))}
              </p>
              <p>
                <a href="https://www.bls.gov/oes/oes_ques.htm">
                  BLS definitions and survey limitations
                </a>
              </p>
            </div>
            <div id="posting-method">
              <h3>Advertised pay</h3>
              <p>
                We count each listing with disclosed pay once. Hourly rates are
                multiplied by 2,080. We take each range’s midpoint and use a
                single rate as given. We calculate the medians of the minimums,
                midpoints and maximums separately. Only categories with at least
                four listings appear.
              </p>
              <p>
                <b>How to cite this guide</b>
              </p>
              <p>
                Nuclear Hustle, <cite>Nuclear Salary Guide</cite>, 2026 edition.
                Include the table title, linked section, data source and
                reference period. Advertised pay changes with the job index.
                Save the dated CSV to retain a snapshot.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Related() {
  const links = getActiveStates().filter((s) =>
    states.some((row) => row.area === s.state.name),
  );
  return (
    <div className="wrap related">
      <h3>Related searches</h3>
      <div>
        <Link href="/nuclear-skills">Nuclear skills report</Link>
        <Link href="/jobs">All nuclear jobs →</Link>
      </div>
      <details>
        <summary>Browse jobs by role or location</summary>
        <div>
          {getActiveCategories().map(({ category, name, count }) => (
            <Link key={category} href={"/jobs/role/" + category}>
              {name} ({fmt(count)})
            </Link>
          ))}
        </div>
        <div>
          {links.map(({ state, count }) => (
            <Link key={state.slug} href={"/jobs/" + state.slug}>
              {state.name} ({fmt(count)})
            </Link>
          ))}
        </div>
      </details>
    </div>
  );
}
export default function SalaryPage() {
  return (
    <div className="crew">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateFaqSchema(questions)).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <article className="salary-report">
        <section className="hero amber">
          <div className="wrap">
            <div className="row">
              <div>
                <nav aria-label="Breadcrumb" className="kicker">
                  <Link href="/">Home</Link> / United States / 2026 edition
                </nav>
                <h1>Nuclear salary guide</h1>
                <p className="lede">
                  In May 2025, US nuclear engineers earned a median of{" "}
                  <b>{usd(national)}</b> a year, nuclear power reactor operators{" "}
                  <b>{usd(roles[1].median)}</b> and nuclear technicians{" "}
                  <b>{usd(roles[2].median)}</b>, according to the Bureau of
                  Labor Statistics.
                </p>
              </div>
              <Image
                unoptimized
                alt=""
                src="/crew/helmet.svg"
                width={480}
                height={360}
              />
            </div>
            <nav className="jump" aria-label="Guide sections">
              <a href="#by-role">Pay by role</a>
              <a href="#by-state">By state</a>
              <a href="#growth">Five-year history</a>
              <a href="#posted-pay">Advertised pay</a>
              <a href="#faq">FAQ</a>
              <a href="#methodology-heading">Sources</a>
            </nav>
          </div>
        </section>
        <RolePay />
        <Geography />
        <History />
        <Advertised />
        <Notes />
        <Related />
      </article>
      <JobAlertForm layout="bar" />
    </div>
  );
}
