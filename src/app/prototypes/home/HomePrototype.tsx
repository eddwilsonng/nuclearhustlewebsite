"use client";

import {
  ArrowRight,
  Bell,
  Bookmark,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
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
  initialVariant,
}: {
  jobs: PrototypeJob[];
  initialVariant: number;
}) {
  const [active, setActive] = useState(initialVariant);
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
        event.altKey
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
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-white">
      <div key={mountKey}>
        <Variant jobs={jobs} />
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

function Marketplace({ jobs }: { jobs: PrototypeJob[] }) {
  return (
    <div className="min-h-full bg-[#f7f8fb] font-sans text-[#13213a]">
      <header className="border-b border-[#dfe4ec] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-5">
          <Logo markClass="bg-[#1d4ed8]" />
          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link href="/jobs">Find jobs</Link>
            <Link href="/companies">Companies</Link>
            <Link href="/plants">Nuclear plants</Link>
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <Link
              href="/login"
              className="hidden text-sm font-semibold text-[#334155] sm:block"
            >
              Sign in
            </Link>
            <Link
              href="/pricing"
              className="rounded-lg bg-[#1d4ed8] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Post a job
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="border-b border-[#dfe4ec] bg-white">
          <div className="mx-auto max-w-7xl px-5 py-12 md:py-16">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e8efff] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
                <Sparkles size={13} aria-hidden="true" />
                146 new roles this week
              </span>
              <h1 className="mt-5 text-4xl leading-[1.05] font-bold tracking-[-0.035em] text-balance md:text-6xl">
                Nuclear jobs, without the noise.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-7 text-[#526178]">
                Search verified roles from US operators, engineering firms, and
                outage contractors.
              </p>
            </div>

            <form
              action="/jobs"
              className="mt-8 grid max-w-5xl gap-2 rounded-xl border border-[#cfd7e4] bg-white p-2 shadow-[0_12px_30px_rgba(15,35,70,0.10)] md:grid-cols-[1fr_0.7fr_auto]"
            >
              <SearchField
                icon={<Search size={19} />}
                label="What"
                placeholder="Job title, skill, or company"
              />
              <SearchField
                icon={<MapPin size={19} />}
                label="Where"
                placeholder="City, state, or remote"
              />
              <button className="min-h-14 rounded-lg bg-[#1d4ed8] px-7 font-semibold text-white">
                Search jobs
              </button>
            </form>

            <div className="mt-4 flex flex-wrap gap-2 text-sm text-[#526178]">
              <span>Popular:</span>
              {["Reactor operator", "Electrical engineer", "Outage", "Health physics"].map(
                (label) => (
                  <Link key={label} href="/jobs" className="font-medium text-[#1d4ed8]">
                    {label}
                  </Link>
                ),
              )}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-7 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <div className="mb-5 flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Recommended openings</h2>
                <p className="mt-1 text-sm text-[#64748b]">Fresh roles from verified employers</p>
              </div>
              <Link href="/jobs" className="hidden text-sm font-semibold text-[#1d4ed8] sm:block">
                View all jobs
              </Link>
            </div>
            <div className="space-y-3">
              {jobs.slice(0, 5).map((job, index) => (
                <MarketplaceJob key={job.id} job={job} featured={index === 0} />
              ))}
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-[#dfe4ec] bg-white p-5">
              <div className="flex size-10 items-center justify-center rounded-lg bg-[#e8efff] text-[#1d4ed8]">
                <Bell size={20} />
              </div>
              <h2 className="mt-4 text-lg font-bold">Jobs matched to you</h2>
              <p className="mt-2 text-sm leading-6 text-[#64748b]">
                Pick your field and location. We&rsquo;ll send new matches once a week.
              </p>
              <button className="mt-4 w-full rounded-lg border border-[#aeb9ca] px-4 py-2.5 text-sm font-semibold">
                Create job alert
              </button>
            </div>
            <div className="rounded-xl border border-[#dfe4ec] bg-[#13213a] p-5 text-white">
              <ShieldCheck className="text-[#93c5fd]" size={22} />
              <h2 className="mt-3 font-bold">Built for nuclear</h2>
              <p className="mt-2 text-sm leading-6 text-[#cbd5e1]">
                No generic energy listings. Every role is reviewed before it reaches the board.
              </p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

function MarketplaceJob({
  job,
  featured,
}: {
  job: PrototypeJob;
  featured: boolean;
}) {
  return (
    <article className="relative rounded-xl border border-[#dfe4ec] bg-white p-5 transition-shadow hover:shadow-[0_8px_24px_rgba(15,35,70,0.08)]">
      <Link href={`/job/${job.slug}`} className="absolute inset-0" aria-label={job.title} />
      <div className="flex gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-[#dfe4ec] bg-[#f8fafc] font-bold text-[#1d4ed8]">
          {job.company.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-3">
            <div className="min-w-0">
              {featured && (
                <span className="mb-1.5 inline-flex rounded-full bg-[#fff4cc] px-2 py-0.5 text-[11px] font-bold text-[#805d00]">
                  FEATURED
                </span>
              )}
              <h3 className="text-lg leading-snug font-bold text-[#13213a]">{job.title}</h3>
              <p className="mt-1 text-sm font-medium text-[#526178]">{job.company}</p>
            </div>
            <button
              className="relative z-10 ml-auto flex size-10 shrink-0 items-center justify-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9]"
              aria-label="Save job"
            >
              <Bookmark size={19} />
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#64748b]">
            <span className="flex items-center gap-1.5">
              <MapPin size={15} /> {job.location}
            </span>
            {formatSalary(job.salary) && (
              <span className="font-semibold text-[#334155]">{formatSalary(job.salary)}</span>
            )}
            <span>{getPostedLabel(job.postedAt)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function OperationsBoard({ jobs }: { jobs: PrototypeJob[] }) {
  return (
    <div className="min-h-full bg-[#e9e9e4] font-sans text-[#161816]">
      <header className="bg-[#171a18] text-white">
        <div className="mx-auto flex h-16 max-w-[88rem] items-center gap-8 px-5">
          <Logo markClass="bg-[#d6ff3f]" inverse />
          <span className="hidden border-l border-white/20 pl-5 text-xs font-semibold tracking-[0.12em] text-white/55 uppercase lg:block">
            US nuclear careers network
          </span>
          <nav className="ml-auto hidden items-center gap-6 text-sm font-semibold md:flex">
            <Link href="/jobs">Job board</Link>
            <Link href="/outages">Outages</Link>
            <Link href="/plants">Plants</Link>
          </nav>
          <Link
            href="/pricing"
            className="ml-auto border border-white/35 px-4 py-2 text-sm font-bold md:ml-0"
          >
            Employer access
          </Link>
        </div>
      </header>

      <main>
        <section className="border-b border-[#b8bab3] bg-[#d6ff3f]">
          <div className="mx-auto grid max-w-[88rem] gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-end lg:py-12">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.14em] uppercase">
                2,184 active openings · refreshed today
              </p>
              <h1 className="mt-4 max-w-4xl text-4xl leading-[0.98] font-black tracking-[-0.045em] uppercase md:text-7xl">
                Work the next generation of nuclear.
              </h1>
            </div>
            <p className="max-w-md text-base leading-7 font-medium">
              Direct openings for operators, engineers, maintainers, HP technicians,
              and outage crews across the US fleet.
            </p>
          </div>
        </section>

        <section className="border-b border-[#b8bab3] bg-[#f6f6f2]">
          <form
            action="/jobs"
            className="mx-auto grid max-w-[88rem] border-x border-[#b8bab3] md:grid-cols-[1fr_0.65fr_auto]"
          >
            <SearchField
              icon={<Search size={18} />}
              label="Role / skill / clearance"
              placeholder="I&C technician, SRO, radiation protection"
              square
            />
            <SearchField
              icon={<MapPin size={18} />}
              label="Plant / state"
              placeholder="Palo Verde or Arizona"
              square
            />
            <button className="min-h-20 bg-[#171a18] px-8 font-bold text-white uppercase">
              Run search
            </button>
          </form>
        </section>

        <section className="mx-auto grid max-w-[88rem] border-x border-[#b8bab3] lg:grid-cols-[17rem_minmax(0,1fr)]">
          <aside className="border-b border-[#b8bab3] bg-[#deded8] p-5 lg:border-r lg:border-b-0">
            <div className="flex items-center justify-between border-b border-[#aaaca5] pb-4">
              <span className="text-sm font-bold uppercase">Filter board</span>
              <SlidersHorizontal size={17} />
            </div>
            <Filter label="Discipline" value="All disciplines" />
            <Filter label="Work type" value="Permanent + outage" />
            <Filter label="Experience" value="Any level" />
            <Filter label="Clearance" value="All access levels" />
            <button className="mt-6 w-full border border-[#777a74] bg-[#f6f6f2] px-3 py-3 text-sm font-bold">
              Save this search
            </button>
            <div className="mt-8 border-t border-[#aaaca5] pt-5">
              <p className="font-mono text-[11px] tracking-wider uppercase">Fleet pulse</p>
              <p className="mt-2 text-3xl font-black">94</p>
              <p className="text-sm text-[#555952]">operating reactors</p>
              <Link href="/outages" className="mt-4 inline-flex text-sm font-bold underline">
                View outage demand
              </Link>
            </div>
          </aside>

          <div className="bg-[#f6f6f2]">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#b8bab3] px-5 py-5">
              <div>
                <p className="font-mono text-[11px] tracking-wider uppercase text-[#656961]">
                  National board / all disciplines
                </p>
                <h2 className="mt-1 text-2xl font-black tracking-tight">2,184 open positions</h2>
              </div>
              <button className="flex items-center gap-2 text-sm font-bold">
                Newest first <ChevronDown size={16} />
              </button>
            </div>
            <div>
              {jobs.map((job, index) => (
                <OperationsJob key={job.id} job={job} number={index + 1} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function OperationsJob({ job, number }: { job: PrototypeJob; number: number }) {
  return (
    <article className="group relative grid gap-3 border-b border-[#c7c9c2] px-5 py-5 hover:bg-white md:grid-cols-[2.4rem_minmax(0,1fr)_12rem_8rem] md:items-center">
      <span className="hidden font-mono text-xs text-[#7b7f77] md:block">
        {String(number).padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <Link href={`/job/${job.slug}`} className="absolute inset-0" aria-label={job.title} />
        <h3 className="text-lg leading-tight font-black tracking-tight group-hover:underline">
          {job.title}
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#5e625b]">{job.company}</p>
      </div>
      <div className="text-sm">
        <p className="font-bold">{job.location}</p>
        <p className="mt-1 text-[#6a6e66] capitalize">{job.category.replace("-", " ")}</p>
      </div>
      <div className="flex items-center justify-between md:block md:text-right">
        <p className="font-mono text-xs font-bold">{formatSalary(job.salary) ?? "PAY OPEN"}</p>
        <p className="mt-1 font-mono text-[11px] text-[#6a6e66]">
          {getPostedLabel(job.postedAt)}
        </p>
      </div>
    </article>
  );
}

function SpecialistNetwork({ jobs }: { jobs: PrototypeJob[] }) {
  return (
    <div className="min-h-full bg-[#f4f2ec] font-sans text-[#15251e]">
      <header className="border-b border-[#cbc9c0] bg-[#f4f2ec]">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center gap-8 px-5">
          <Logo markClass="bg-[#146b45]" />
          <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
            <Link href="/jobs">Browse roles</Link>
            <Link href="/companies">Employers</Link>
            <Link href="/nuclear-salary">Salary guide</Link>
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <Link href="/login" className="hidden text-sm font-semibold sm:block">
              Sign in
            </Link>
            <Link
              href="/signup/job-seeker"
              className="rounded-full bg-[#146b45] px-5 py-2.5 text-sm font-bold text-white"
            >
              Join the network
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="overflow-hidden border-b border-[#cbc9c0]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold text-[#146b45]">
                <CheckCircle2 size={17} />
                The specialist network for nuclear careers
              </p>
              <h1 className="mt-5 max-w-4xl text-5xl leading-[0.98] font-semibold tracking-[-0.05em] text-balance md:text-7xl">
                Better nuclear roles find you here.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4c5c54]">
                One profile puts you in front of verified operators and nuclear
                employers—without exposing your details until you choose.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/signup/job-seeker"
                  className="inline-flex min-h-12 items-center rounded-full bg-[#146b45] px-6 font-bold text-white"
                >
                  Build your profile <ArrowRight className="ml-2" size={18} />
                </Link>
                <Link
                  href="/jobs"
                  className="inline-flex min-h-12 items-center rounded-full border border-[#8e968f] px-6 font-bold"
                >
                  Browse open roles
                </Link>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#4c5c54]">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-[#146b45]" /> Private by default
                </span>
                <span className="flex items-center gap-2">
                  <Building2 size={17} className="text-[#146b45]" /> Verified employers
                </span>
                <span className="flex items-center gap-2">
                  <BriefcaseBusiness size={17} className="text-[#146b45]" /> Nuclear only
                </span>
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-[#19392d] p-6 text-white shadow-[0_24px_70px_rgba(21,37,30,0.18)] md:p-7">
              <p className="text-xs font-bold tracking-[0.13em] text-[#a9d8bd] uppercase">
                Your weekly matches
              </p>
              <h2 className="mt-3 text-2xl font-semibold">Roles that fit your experience</h2>
              <div className="mt-6 space-y-3">
                {jobs.slice(0, 3).map((job, index) => (
                  <div key={job.id} className="rounded-xl bg-white/[0.08] p-4">
                    <div className="flex items-start gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#b9f1ce] text-xs font-black text-[#123c2a]">
                        {98 - index * 4}%
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm leading-snug font-bold">{job.title}</p>
                        <p className="mt-1 text-xs text-white/65">
                          {job.company} · {job.location}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-5 w-full rounded-full bg-[#b9f1ce] px-4 py-3 text-sm font-bold text-[#123c2a]">
                See why these match
              </button>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-12">
            <form
              action="/jobs"
              className="grid gap-3 rounded-2xl border border-[#d6d7d1] bg-[#f8f8f5] p-3 md:grid-cols-[1fr_0.7fr_auto]"
            >
              <SearchField
                icon={<Search size={19} />}
                label="Search specialist roles"
                placeholder="Role, qualification, or employer"
              />
              <SearchField
                icon={<MapPin size={19} />}
                label="Location"
                placeholder="State, plant, or remote"
              />
              <button className="min-h-14 rounded-xl bg-[#15251e] px-7 font-bold text-white">
                Find roles
              </button>
            </form>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#146b45]">LATEST OPENINGS</p>
                <h2 className="mt-1 text-3xl font-semibold tracking-tight">
                  Roles worth a closer look
                </h2>
              </div>
              <Link href="/jobs" className="font-bold text-[#146b45]">
                Browse all roles →
              </Link>
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {jobs.slice(0, 4).map((job) => (
                <SpecialistJob key={job.id} job={job} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SpecialistJob({ job }: { job: PrototypeJob }) {
  return (
    <article className="relative rounded-2xl border border-[#d6d7d1] bg-white p-5 hover:border-[#8e968f]">
      <Link href={`/job/${job.slug}`} className="absolute inset-0" aria-label={job.title} />
      <div className="flex items-start gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#e1eee6] text-sm font-black text-[#146b45]">
          {job.company.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold tracking-wide text-[#146b45] uppercase">
            Verified employer
          </p>
          <h3 className="mt-1 text-lg leading-snug font-bold">{job.title}</h3>
          <p className="mt-1 text-sm text-[#596760]">{job.company}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#596760]">
            <span>{job.location}</span>
            <span>{formatSalary(job.salary) ?? "Salary on application"}</span>
            <span>{getPostedLabel(job.postedAt)}</span>
          </div>
        </div>
        <Bookmark className="relative z-10 shrink-0 text-[#596760]" size={19} />
      </div>
    </article>
  );
}

function SearchField({
  icon,
  label,
  placeholder,
  square = false,
}: {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  square?: boolean;
}) {
  return (
    <label
      className={`flex min-h-14 items-center gap-3 bg-white px-4 ${
        square ? "border-r border-[#b8bab3] md:min-h-20" : "rounded-lg"
      }`}
    >
      <span className="shrink-0 text-current opacity-55">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold tracking-wide uppercase opacity-55">
          {label}
        </span>
        <input
          name={label}
          className="mt-0.5 w-full bg-transparent text-base font-medium outline-none placeholder:font-normal placeholder:opacity-55"
          placeholder={placeholder}
        />
      </span>
    </label>
  );
}

function Filter({ label, value }: { label: string; value: string }) {
  return (
    <button className="flex w-full items-center justify-between border-b border-[#aaaca5] py-4 text-left">
      <span>
        <span className="block font-mono text-[10px] tracking-wider text-[#666a62] uppercase">
          {label}
        </span>
        <span className="mt-1 block text-sm font-bold">{value}</span>
      </span>
      <ChevronDown size={16} />
    </button>
  );
}

function Logo({
  markClass,
  inverse = false,
}: {
  markClass: string;
  inverse?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`flex shrink-0 items-center gap-2.5 font-bold tracking-[-0.02em] ${
        inverse ? "text-white" : ""
      }`}
    >
      <span className={`grid size-7 place-items-center ${markClass}`}>
        <span className="size-2.5 rounded-full border-2 border-current" />
      </span>
      Nuclear Hustle
    </Link>
  );
}
