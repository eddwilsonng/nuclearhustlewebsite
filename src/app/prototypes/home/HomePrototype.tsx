"use client";

import { Bookmark, MapPin, Search } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { formatSalary } from "@/lib/salary";
import { getPostedLabel } from "@/lib/jobs/dates";
import type { Salary } from "@/lib/types";

type PrototypeJob = {
  id: string;
  slug: string;
  title: string;
  company: string;
  location: string;
  category: string;
  salary?: Salary | null;
  postedAt: string;
};

const variants = [
  { name: "Marketplace", component: Marketplace },
  { name: "Operations", component: OperationsBoard },
  { name: "Specialist", component: SpecialistNetwork },
] as const;

export function HomePrototype({
  jobs,
  total,
  initialVariant,
}: {
  jobs: PrototypeJob[];
  total: number;
  initialVariant: number;
}) {
  const [active, setActive] = useState(() =>
    Number.isInteger(initialVariant) &&
    initialVariant >= 0 &&
    initialVariant < variants.length
      ? initialVariant
      : 0,
  );
  const [mountKey, setMountKey] = useState(0);
  const pickerRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const highlightRef = useRef<HTMLSpanElement>(null);

  const choose = useCallback((index: number) => {
    if (index < 0 || index >= variants.length) return;
    setActive(index);
    setMountKey((key) => key + 1);
    const url = new URL(window.location.href);
    url.searchParams.set("v", String(index + 1));
    window.history.replaceState(null, "", url);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (
        /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) ||
        target.isContentEditable ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      ) {
        return;
      }

      const number = Number.parseInt(event.key, 10);
      if (number >= 1 && number <= variants.length) choose(number - 1);
      else if (event.key === "ArrowRight") choose((active + 1) % variants.length);
      else if (event.key === "ArrowLeft")
        choose((active - 1 + variants.length) % variants.length);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active, choose]);

  useLayoutEffect(() => {
    const picker = pickerRef.current;
    const highlight = highlightRef.current;
    const item = itemRefs.current[active];
    if (!picker || !highlight || !item) return;

    const position = () => {
      highlight.style.width = `${item.offsetWidth}px`;
      highlight.style.transform = `translateX(${item.offsetLeft}px)`;
    };

    position();
    const frame = requestAnimationFrame(() =>
      requestAnimationFrame(() => picker.setAttribute("data-ready", "")),
    );
    window.addEventListener("resize", position);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", position);
    };
  }, [active]);

  const Variant = variants[active].component;

  return (
    <div className="min-h-dvh bg-white">
      <div key={mountKey}>
        <Variant jobs={jobs} total={total} />
      </div>

      <nav
        ref={pickerRef}
        className="proto-picker"
        aria-label="Prototype variants"
      >
        <span
          ref={highlightRef}
          className="proto-picker-highlight"
          aria-hidden="true"
        />
        {variants.map((variant, index) => (
          <button
            key={variant.name}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
            className="proto-picker-item"
            data-active={index === active ? "" : undefined}
            aria-current={index === active ? "true" : undefined}
            onClick={() => choose(index)}
          >
            {variant.name}
          </button>
        ))}
      </nav>
    </div>
  );
}

const fields = ["All", "Operations", "Engineering", "Maintenance", "Health Physics"];

const press =
  "touch-manipulation select-none transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

function fieldLabel(category: string) {
  const labels: Record<string, string> = {
    operations: "Operations",
    engineering: "Engineering",
    maintenance: "Maintenance",
    "health-physics": "Health Physics",
    security: "Security",
    training: "Training",
    administrative: "Admin",
  };
  return labels[category] ?? "General";
}

function useBoard(jobs: PrototypeJob[]) {
  const [query, setQuery] = useState("");
  const [where, setWhere] = useState("");
  const [field, setField] = useState("All");
  const shown = jobs.filter((job) => {
    const q = query.trim().toLowerCase();
    const place = where.trim().toLowerCase();
    const text = `${job.title} ${job.company} ${fieldLabel(job.category)}`.toLowerCase();
    const matchesField = field === "All" || fieldLabel(job.category) === field;
    return (
      matchesField &&
      (!q || text.includes(q)) &&
      (!place || job.location.toLowerCase().includes(place))
    );
  });
  return { query, setQuery, where, setWhere, field, setField, shown };
}

function Marketplace({ jobs, total }: { jobs: PrototypeJob[]; total: number }) {
  const board = useBoard(jobs);
  return (
    <div className="min-h-dvh bg-[#f5f6f8] pb-28 font-sans text-[#17191c]">
      <header className="border-b border-[#e1e4ea] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
          <Logo />
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <Link href="/jobs">Jobs</Link>
            <Link href="/companies">Companies</Link>
            <Link href="/plants">Plants</Link>
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <Link href="/login" className="hidden text-sm font-semibold sm:block">
              Sign in
            </Link>
            <Link href="/pricing" className={`${press} rounded-md bg-[#17191c] px-3.5 py-2 text-sm font-semibold text-white`}>
              Post a job
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <h1 className="text-3xl font-semibold tracking-[-0.03em]">Search nuclear jobs</h1>
        <p className="mt-1 text-sm text-[#5d646e]">
          {board.shown.length} shown of {total.toLocaleString("en-US")} open roles
        </p>
        <form
          className="mt-4 rounded-lg border border-[#d5dae2] bg-white p-2 shadow-[0_1px_2px_rgba(23,25,28,0.06)]"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid gap-2 md:grid-cols-[minmax(0,1fr)_16rem_auto]">
            <SearchField label="Role or company" placeholder="I&C, SRO, Duke Energy" value={board.query} onChange={board.setQuery} icon={<Search size={18} />} />
            <SearchField label="Location" placeholder="Plant, city, or state" value={board.where} onChange={board.setWhere} icon={<MapPin size={18} />} />
            <button className={`${press} min-h-14 rounded-md bg-[#17191c] px-6 font-semibold text-white`}>
              Search
            </button>
          </div>
        </form>
        <div className="mt-3 flex min-w-0 max-w-full gap-2 overflow-x-auto" role="toolbar" aria-label="Field">
          {fields.map((name) => (
            <button
              key={name}
              aria-pressed={board.field === name}
              onClick={() => board.setField(name)}
              className={`${press} shrink-0 rounded-full border px-3 py-1.5 text-sm font-medium ${
                board.field === name ? "border-[#17191c] bg-[#17191c] text-white" : "border-[#d5dae2] bg-white"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="mt-4 overflow-hidden rounded-lg border border-[#d5dae2] bg-white">
          {board.shown.length === 0 ? (
            <Empty query={board.query} />
          ) : (
            board.shown.map((job) => <SearchRow key={job.id} job={job} />)
          )}
        </div>
      </main>
    </div>
  );
}

function SearchRow({ job }: { job: PrototypeJob }) {
  const pay = formatSalary(job.salary);
  return (
    <article className="relative grid min-w-0 gap-3 border-b border-[#e7eaef] px-4 py-4 last:border-b-0 hover:bg-[#f7f8fa] md:grid-cols-[minmax(0,1fr)_11rem_8rem_auto] md:items-center">
      <div className="min-w-0">
        <h2 className="text-base leading-snug font-semibold [overflow-wrap:anywhere]">
          <Link href={`/job/${job.slug}`} className="after:absolute after:inset-0">
            {job.title}
          </Link>
        </h2>
        <p className="mt-1 text-sm text-[#5d646e] [overflow-wrap:anywhere]">{job.company}</p>
      </div>
      <p className="min-w-0 text-sm [overflow-wrap:anywhere]">{job.location}</p>
      <p className="text-sm font-medium tabular-nums">{pay ?? "Pay not listed"}</p>
      <div className="flex items-center justify-between gap-3 md:justify-end">
        <p className="text-sm text-[#5d646e] tabular-nums">{getPostedLabel(job.postedAt)}</p>
        <button className={`${press} relative z-10 flex size-10 items-center justify-center rounded-md hover:bg-[#eceff3]`} aria-label={`Save ${job.title}`}>
          <Bookmark size={18} />
        </button>
      </div>
    </article>
  );
}

function OperationsBoard({ jobs, total }: { jobs: PrototypeJob[]; total: number }) {
  const board = useBoard(jobs);
  return (
    <div className="min-h-dvh bg-[#f4f1ea] pb-28 font-sans text-[#1a1c19]">
      <header className="border-t-4 border-[#d6a400] bg-[#1a1c19] text-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-4">
          <Logo inverse />
          <p className="hidden font-mono text-xs text-white/70 sm:block">
            {total.toLocaleString("en-US")} open · updated today
          </p>
          <nav className="ml-auto hidden gap-5 text-sm font-semibold md:flex">
            <Link href="/jobs">Board</Link>
            <Link href="/outages">Outages</Link>
            <Link href="/plants">Plants</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto grid max-w-7xl lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside className="border-b border-[#d9d3c6] p-4 lg:min-h-[calc(100dvh-3.5rem)] lg:border-r lg:border-b-0">
          <h1 className="text-lg font-semibold">Open roles</h1>
          <form className="mt-4" onSubmit={(event) => event.preventDefault()}>
            <SearchField label="Find on the board" placeholder="Role, plant, company" value={board.query} onChange={board.setQuery} icon={<Search size={16} />} />
          </form>
          <div className="mt-5 flex flex-wrap gap-2 lg:flex-col" role="group" aria-label="Discipline">
            {fields.map((name) => (
              <button
                key={name}
                aria-pressed={board.field === name}
                onClick={() => board.setField(name)}
                className={`${press} border px-3 py-2 text-left text-sm font-medium lg:w-full ${
                  board.field === name ? "border-[#1a1c19] bg-[#1a1c19] text-white" : "border-[#cfc8ba] bg-white"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </aside>
        <section>
          <div className="flex items-baseline justify-between border-b border-[#d9d3c6] px-4 py-3">
            <h2 className="font-mono text-xs tracking-wide uppercase">
              {board.shown.length} of {total.toLocaleString("en-US")}
            </h2>
            <p className="text-sm">Newest first</p>
          </div>
          {board.shown.length === 0 ? (
            <Empty query={board.query} />
          ) : (
            board.shown.map((job, index) => <LedgerRow key={job.id} job={job} number={index + 1} />)
          )}
        </section>
      </main>
    </div>
  );
}

function LedgerRow({ job, number }: { job: PrototypeJob; number: number }) {
  return (
    <article className="relative grid min-w-0 gap-2 border-b border-[#e3ddd1] px-4 py-3 hover:bg-white md:grid-cols-[2rem_minmax(0,1fr)_minmax(0,12rem)_9rem] md:items-start">
      <span className="hidden pt-1 font-mono text-xs text-[#756f63] md:block">{String(number).padStart(2, "0")}</span>
      <div className="min-w-0">
        <h3 className="leading-snug font-semibold [overflow-wrap:anywhere]">
          <Link href={`/job/${job.slug}`} className="after:absolute after:inset-0">
            {job.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-[#5f5a50] [overflow-wrap:anywhere]">{job.company}</p>
      </div>
      <div className="min-w-0 text-sm [overflow-wrap:anywhere]">
        <p>{job.location}</p>
        <p className="mt-1 text-[#756f63]">{fieldLabel(job.category)}</p>
      </div>
      <div className="font-mono text-xs md:text-right">
        <p className="font-semibold tabular-nums">{formatSalary(job.salary) ?? "Pay open"}</p>
        <p className="mt-1 text-[#756f63] tabular-nums">{getPostedLabel(job.postedAt)}</p>
      </div>
    </article>
  );
}

function SpecialistNetwork({ jobs, total }: { jobs: PrototypeJob[]; total: number }) {
  const [query, setQuery] = useState("");
  const matches = jobs.filter((job) => {
    const q = query.trim().toLowerCase();
    return !q || `${job.title} ${job.company} ${job.location}`.toLowerCase().includes(q);
  });
  return (
    <div className="min-h-dvh bg-white pb-28 font-sans text-[#17211c]">
      <header className="border-b border-[#e4e7e4]">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-4">
          <Logo />
          <p className="ml-auto text-sm font-semibold">Jordan Hale</p>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-6">
        <p className="text-sm font-medium text-[#216348]">Signed in · Illinois · Operations and outage work</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em]">Your matches</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[#59655e]">
          {matches.length} roles from the current board of {total.toLocaleString("en-US")}, based on Illinois, operations, and outage work.
        </p>
        <form className="mt-5" onSubmit={(event) => event.preventDefault()}>
          <SearchField label="Narrow your matches" placeholder="Plant, employer, or role" value={query} onChange={setQuery} icon={<Search size={18} />} />
        </form>
        <div className="mt-4 divide-y divide-[#e4e7e4] border-y border-[#e4e7e4]">
          {matches.length === 0 ? (
            <Empty query={query} />
          ) : (
            matches.map((job) => <MatchRow key={job.id} job={job} />)
          )}
        </div>
        <Link href="/jobs" className="mt-6 inline-flex text-sm font-semibold underline underline-offset-4">
          Search all {total.toLocaleString("en-US")} roles
        </Link>
      </main>
    </div>
  );
}

function MatchRow({ job }: { job: PrototypeJob }) {
  return (
    <article className="relative min-w-0 py-4">
      <p className="text-sm text-[#216348] [overflow-wrap:anywhere]">{fieldLabel(job.category)} · {job.location}</p>
      <h2 className="mt-1 text-lg leading-snug font-semibold [overflow-wrap:anywhere]">
        <Link href={`/job/${job.slug}`} className="after:absolute after:inset-0">
          {job.title}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-[#59655e] [overflow-wrap:anywhere]">
        {job.company} · {formatSalary(job.salary) ?? "Pay not listed"} · {getPostedLabel(job.postedAt)}
      </p>
    </article>
  );
}

function Empty({ query }: { query: string }) {
  return <p className="px-4 py-8 text-sm text-[#5d646e]">No roles match {query ? `“${query}”` : "this filter"}.</p>;
}

function SearchField({
  label,
  placeholder,
  value,
  onChange,
  icon,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  icon: React.ReactNode;
}) {
  return (
    <label className="flex min-h-14 min-w-0 items-center gap-3 rounded-md border border-[#d5dae2] bg-white px-3">
      <span className="shrink-0 opacity-60">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold">{label}</span>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="mt-0.5 w-full bg-transparent text-base outline-none placeholder:text-[#8b919a]"
        />
      </span>
    </label>
  );
}

function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className={`font-semibold tracking-[-0.02em] ${inverse ? "text-white" : ""}`}>
      Nuclear Hustle
    </Link>
  );
}

