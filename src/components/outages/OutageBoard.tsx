'use client';

import Image from 'next/image';
import {
  Activity,
  ArrowUpDown,
  ChartGantt,
  ChevronLeft,
  ChevronRight,
  Link2,
  List,
  Search,
  X,
} from 'lucide-react';
import { Fragment, memo, useEffect, useRef, useState } from 'react';
import { calendarDays, shiftIsoDate } from '@/lib/outages/dates';
import {
  confidenceLabel,
  cycleMonths,
  formatCompactWindow,
  formatLongDate,
  outageTypeLabel,
  seasonOf,
} from '@/lib/outages/format';
import type { ScheduleUnit } from '@/lib/outages/schedule';

export type BoardUnit = Pick<
  ScheduleUnit,
  | 'unitId'
  | 'unitLabel'
  | 'plantSlug'
  | 'plantName'
  | 'stateCode'
  | 'stateName'
  | 'operator'
  | 'cycleDays'
  | 'current'
  | 'forecast'
  | 'power'
> & {
  city: string;
  jobs: string | null;
  last: string;
};
const defaults = {
  q: '',
  state: '',
  operator: '',
  season: '',
  sort: 'window',
  order: 'asc',
  view: 'date',
  period: '',
  limit: '10',
};
type View = typeof defaults;
const sorts = {
  window: 'Date',
  unit: 'Plant',
  state: 'State',
  operator: 'Operator',
  last: 'Last start',
  cycle: 'Cycle',
};
const nameOf = (u: BoardUnit) =>
  u.plantName === u.unitLabel ? u.plantName : u.plantName + ' · ' + u.unitLabel;
const local = (u: BoardUnit) => [u.city, u.stateCode].filter(Boolean).join(', ');
const power = (u: BoardUnit) => (u.power === null ? 'Output unavailable' : u.power + '% power');
const longMonth = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const shortMonth = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
const month = (iso: string, short = false) => (short ? shortMonth : longMonth).format(new Date(iso));
const group = (u: BoardUnit) =>
  u.forecast ? (u.forecast.dueNow ? 'Due now' : month(u.forecast.forecastStart)) : 'No forecast available';
const forecastLabel = (u: BoardUnit) => {
  const f = u.forecast;
  if (!f) return 'No estimate';
  return f.dueNow ? 'Due now' : formatCompactWindow(f.windowStart, f.windowEnd).replace(' to ', ' – ');
};
function currentLabel(u: BoardUnit, asOf: string) {
  const c = u.current;
  if (!c) return '';
  const typical = c.expectedReturn ? calendarDays(c.startDate, c.expectedReturn) : 0;
  return [
    'Started ' + formatLongDate(c.startDate),
    typical > 0 ? 'Typically ' + typical + ' days' : '',
    c.expectedReturn && c.expectedReturn >= asOf
      ? 'Estimated return ' + formatLongDate(c.expectedReturn)
      : 'Return unknown',
  ]
    .filter(Boolean)
    .join(' · ');
}
function start(u: BoardUnit, asOf: string) {
  return u.current?.startDate ?? (u.forecast?.dueNow ? asOf : (u.forecast?.forecastStart ?? ''));
}
function compare(a: BoardUnit, b: BoardUnit, v: View, asOf: string) {
  function key(u: BoardUnit) {
    switch (v.sort) {
      case 'unit':
        return nameOf(u);
      case 'state':
        return u.stateName;
      case 'operator':
        return u.operator;
      case 'last':
        return u.last;
      case 'cycle':
        return u.cycleDays ?? 548;
      default:
        return start(u, asOf) || '9999';
    }
  }
  const x = key(a),
    y = key(b);
  return (x < y ? -1 : x > y ? 1 : 0) * (v.order === 'desc' ? -1 : 1) || nameOf(a).localeCompare(nameOf(b));
}

// Use calendar months in UTC. Each band covers possible starts, inclusive of the final day.
function boundary(block: number, offset = 0) {
  return new Date(Date.UTC(Math.floor(block / 3), (block % 3) * 4 + offset, 1)).toISOString().slice(0, 10);
}
function blockOf(iso: string) {
  return Number(iso.slice(0, 4)) * 3 + Math.floor((Number(iso.slice(5, 7)) - 1) / 4);
}
function blockName(block: number) {
  return month(boundary(block), true) + ' – ' + month(boundary(block, 3));
}
function overlaps(u: BoardUnit, block: number, asOf: string) {
  const f = u.forecast;
  return (
    !!f &&
    (f.dueNow
      ? block === blockOf(asOf)
      : f.windowStart < boundary(block, 4) && f.windowEnd >= boundary(block))
  );
}
function Timeline({ unit, block }: { unit: BoardUnit; block: number }) {
  const f = unit.forecast!;
  function position(iso: string) {
    const d = new Date(iso);
    const days = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    return Math.max(
      0,
      Math.min(100, 25 * ((blockOf(iso) - block) * 4 + (d.getUTCMonth() % 4) + (d.getUTCDate() - 1) / days)),
    );
  }
  return (
    <span>
      {!f.dueNow && (
        <>
          <span className="scale" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i}>{month(boundary(block, i), true)}</span>
            ))}
          </span>
          <span className="track" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <b
              style={{
                left: position(f.windowStart) + '%',
                right: 100 - position(shiftIsoDate(f.windowEnd, 1)) + '%',
              }}
            />
          </span>
        </>
      )}
      <span className="meta">
        {!f.dueNow && 'Possible start · '}
        {forecastLabel(unit)}
        {!f.dueNow && f.windowStart < boundary(block) && ' · Starts earlier'}
        {!f.dueNow && f.windowEnd >= boundary(block, 4) && ' · Continues later'}
      </span>
      {f.durationDays > 0 && <span className="meta">Typical length · {f.durationDays} days</span>}
    </span>
  );
}
function Links({ unit: u }: { unit: BoardUnit }) {
  return (
    <>
      <div className="actions">
        <a href={'/plants/' + u.plantSlug + '#outages'}>{u.plantName} outage history →</a>
        {u.jobs && <a href={u.jobs}>All {u.stateName} jobs →</a>}
      </div>
      {u.jobs && <span className="meta">Statewide listings may include other sites.</span>}
    </>
  );
}
const UnitRow = memo(function UnitRow({
  unit: u,
  asOf,
  block,
  select,
  hidden,
}: {
  unit: BoardUnit;
  asOf: string;
  block?: number;
  select: (unit: BoardUnit) => void;
  hidden?: boolean;
}) {
  const c = u.current,
    f = u.forecast;
  const site = (
    <span>
      <strong>{nameOf(u)}</strong>
      <span className="meta">
        {local(u)} · {u.operator}
      </span>
    </span>
  );
  return (
    <details className="units" hidden={hidden} data-unit={u.unitId}>
      <summary>
        {c ? (
          <span>
            <strong>{nameOf(u)}</strong>
            <span className="meta">
              {local(u)}
              {c.dayOfOutage ? ' · Day ' + c.dayOfOutage : ''}
            </span>
            <span className="meta">
              {power(u)} · {c.type === 'refueling' ? 'Likely refueling' : outageTypeLabel(c.type)}
            </span>
          </span>
        ) : block !== undefined ? (
          <>
            {site}
            <Timeline unit={u} block={block} />
          </>
        ) : (
          <>
            <span>
              <span className="date">{forecastLabel(u)}</span>
              {f && f.durationDays > 0 && (
                <span className="meta">Typical length · {f.durationDays} days</span>
              )}
            </span>
            {site}
          </>
        )}
      </summary>
      <div className="detail">
        {c ? (
          <p>
            {currentLabel(u, asOf)} · {u.operator}
          </p>
        ) : (
          <p>
            {power(u)}
            {f && ' · ' + confidenceLabel(f.confidence)}
            {f?.dueNow && ' · Past the expected start, awaiting confirmation'}
          </p>
        )}
        <p>
          Last refueling · {u.last ? formatLongDate(u.last) : 'None on record'}
          <br />
          Cycle · {u.cycleDays ? cycleMonths(u.cycleDays) + ' months' : 'Default 18 months'}
        </p>
        <button className="compare" aria-haspopup="dialog" onClick={() => select(u)}>
          Plant details →
        </button>
        <Links unit={u} />
      </div>
    </details>
  );
});
function readView(): View {
  const p = new URLSearchParams(window.location.search);
  const v = { ...defaults };
  for (const k of Object.keys(v) as (keyof View)[]) v[k] = p.get(k) || defaults[k];
  if (!Object.hasOwn(sorts, v.sort)) v.sort = 'window';
  if (!['spring', 'fall'].includes(v.season)) v.season = '';
  if (v.order !== 'desc') v.order = 'asc';
  return v;
}
export function OutageBoard({
  units,
  asOf,
  span,
  soon,
  stale,
}: {
  units: BoardUnit[];
  asOf: string;
  span: string;
  soon: number;
  stale: boolean;
}) {
  // Render the complete, unfiltered report before applying URL controls in the browser.
  const [view, setView] = useState(defaults);
  const [ready, setReady] = useState(false);
  const [filters, setFilters] = useState(false);
  const [selected, setSelected] = useState<BoardUnit | null>(null);
  const [copied, setCopied] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const now = useRef<HTMLDetailsElement>(null);
  const query = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const available = !!asOf && units.length > 0;
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1001px)');
    function updateRail() {
      if (now.current) now.current.open = desktop.matches || location.hash === '#in-outage';
    }
    function restore() {
      setView(readView());
      setReady(true);
      updateRail();
      const open = history.state?.outageUnits;
      if (Array.isArray(open)) {
        for (const item of document.querySelectorAll<HTMLDetailsElement>(
          '.outage-board details[data-unit]',
        )) {
          item.open = open.includes(item.dataset.unit);
        }
      }
    }
    function remember() {
      const outageUnits = Array.from(
        document.querySelectorAll<HTMLDetailsElement>('.outage-board details[data-unit][open]'),
        (node) => node.dataset.unit,
      );
      history.replaceState({ ...history.state, outageUnits }, '', location.href);
    }
    desktop.addEventListener('change', updateRail);
    window.addEventListener('pagehide', remember);
    const frame = requestAnimationFrame(restore);
    window.addEventListener('popstate', restore);
    window.addEventListener('hashchange', restore);
    return () => {
      desktop.removeEventListener('change', updateRail);
      window.removeEventListener('pagehide', remember);
      cancelAnimationFrame(frame);
      window.removeEventListener('popstate', restore);
      window.removeEventListener('hashchange', restore);
    };
  }, []);
  function change(patch: Partial<View>) {
    const next = { ...view, limit: '10', ...patch };
    const url = new URL(location.href);
    for (const key of Object.keys(defaults) as (keyof View)[]) {
      if (next[key] === defaults[key]) url.searchParams.delete(key);
      else url.searchParams.set(key, next[key]);
    }
    history.replaceState(null, '', url);
    setView(next);
  }
  const chart = view.view === 'timeline';
  const filterCount = [view.state, view.operator, view.season].filter(Boolean).length;
  const limit = ready ? Math.max(10, Math.min(units.length, parseInt(view.limit) || 10)) : units.length;
  const terms = view.q.toLowerCase().trim().split(/\s+/);
  const matches = units.filter(
    (u) =>
      (!view.state || view.state === u.stateName) &&
      (!view.operator || view.operator === u.operator) &&
      (!view.season || view.season === seasonOf(start(u, asOf))) &&
      terms.every((t) =>
        [nameOf(u), u.city, u.operator, u.stateName, u.stateCode].join(' ').toLowerCase().includes(t),
      ),
  );
  const current = matches.filter((u) => u.current).sort((a, b) => compare(a, b, view, asOf));
  const future = matches.filter((u) => !u.current).sort((a, b) => compare(a, b, view, asOf));
  const periods = units.flatMap((u) =>
    u.forecast && !u.current ? [blockOf(u.forecast.windowStart), blockOf(u.forecast.windowEnd)] : [],
  );
  const first = blockOf(asOf || '2000-01-01');
  const min = Math.min(first, ...periods),
    max = Math.max(first, ...periods);
  // Open the timeline at the first estimated start, even if an uncertainty band stretches into the previous block.
  const starts = units.filter((u) => u.forecast && !u.current).map((u) => blockOf(start(u, asOf)));
  const automatic = starts.length ? Math.max(first, Math.min(...starts)) : first;
  const block = /^\d{4}-(01|05|09)-01$/.test(view.period)
    ? Math.min(max, Math.max(min, blockOf(view.period)))
    : automatic;
  const visible = chart ? future.filter((u) => overlaps(u, block, asOf)) : future;
  const nearest =
    chart && !visible.length
      ? Array.from({ length: max - min + 1 }, (_, i) => min + i)
          .sort((a, b) => Math.abs(block - a) - Math.abs(block - b))
          .find((b) => future.some((u) => overlaps(u, b, asOf)))
      : undefined;
  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);
  const count = visible.length;
  const outside = future.filter((u) => u.forecast).length;
  const showMore = (amount: number) => {
    const target = list.current?.querySelectorAll('summary')[limit];
    change({ limit: String(limit + amount) });
    requestAnimationFrame(() => target?.focus());
  };
  const selectOptions = (key: 'operator' | 'state') =>
    [...new Set(units.map((u) => (key === 'operator' ? u.operator : u.stateName)))]
      .sort()
      .map((x) => <option key={x}>{x}</option>);
  const countText = count + (count === 1 ? ' forecast' : ' forecasts');
  return (
    <div className={'outage-board' + (ready ? ' enhanced' : '')}>
      <div className="hero">
        <div className="wrap">
          <div className="title">
            <h1>
              Nuclear Outage <span>Schedule {span}</span>
            </h1>
            <p>
              See which US nuclear plants are in outage, when the next refueling outages are expected and how
              long they typically last. Plan your next contract and find nuclear work across the country.
            </p>
            <Image src="/crew/helmet.svg" width={186} height={140} alt="" priority />
          </div>
          {available ? (
            <>
              <div className="totals">
                <span>
                  <b>{units.length}</b> US reactor units
                </span>
                <span>
                  <b>{units.filter((u) => u.current).length}</b> in outage
                </span>
                <span>
                  <b>{soon}</b> estimated starts in 90 days
                </span>
                <span>
                  {stale ? 'Older report · ' : ''}NRC power data ·{' '}
                  <time dateTime={asOf}>{formatLongDate(asOf)}</time>
                </span>
              </div>
              <div
                className="filters"
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && filters) {
                    setFilters(false);
                    toggle.current?.focus();
                  }
                }}
              >
                <label data-icon="">
                  <Search />
                  <input
                    ref={query}
                    id="q"
                    type="search"
                    aria-label="Find plant, city or unit"
                    placeholder="Plant, city or unit"
                    value={view.q}
                    onChange={(e) => change({ q: e.target.value })}
                  />
                </label>
                <button
                  id="filterToggle"
                  ref={toggle}
                  aria-controls="state operator season"
                  aria-expanded={filters}
                  onClick={() => setFilters(!filters)}
                >
                  Filters{filterCount ? ' (' + filterCount + ')' : ''} {filters ? '−' : '+'}
                </button>
                <select
                  id="state"
                  aria-label="State"
                  value={view.state}
                  onChange={(e) => change({ state: e.target.value })}
                >
                  <option value="">All states</option>
                  {selectOptions('state')}
                </select>
                <select
                  id="operator"
                  aria-label="Operator"
                  value={view.operator}
                  onChange={(e) => change({ operator: e.target.value })}
                >
                  <option value="">All operators</option>
                  {selectOptions('operator')}
                </select>
                <select
                  id="season"
                  aria-label="Season"
                  value={view.season}
                  onChange={(e) => change({ season: e.target.value })}
                >
                  <option value="">All seasons</option>
                  <option value="spring">Spring</option>
                  <option value="fall">Fall</option>
                </select>
              </div>
            </>
          ) : (
            <p id="schedule">
              The outage report is temporarily unavailable. <a href="#all-reactors">Browse all reactors ↓</a>
            </p>
          )}
        </div>
      </div>
      {available && (
        <div className="wrap layout" id="schedule">
          <aside id="in-outage">
            <details id="now" ref={now} open={!future.length && !!current.length}>
              <summary>
                <span data-icon="">
                  <Activity />
                  In outage <b>{current.length}</b>
                </span>
              </summary>
              <div id="active">
                {current.length ? (
                  current.map((u) => <UnitRow key={u.unitId} unit={u} asOf={asOf} select={setSelected} />)
                ) : (
                  <p>No matching outages in progress on this report.</p>
                )}
              </div>
            </details>
            <div className="info">
              <h2>Reading the schedule</h2>
              <p>
                The range shows when refueling could begin. The month heading uses the estimated start.
                Typical length is a separate estimate.
              </p>
              <p>Confirm dates and work locations with the employer before booking travel.</p>
              <a href="#methodology">How estimates work ↓</a>
            </div>
          </aside>
          <section id="upcoming" aria-labelledby="heading">
            <div className="tools">
              <h2 id="heading">Upcoming</h2>
              <div className="switch">
                <button id="list" aria-pressed={!chart} onClick={() => change({ view: 'date' })}>
                  <List />
                  {view.sort === 'window' ? 'By date' : 'List'}
                </button>
                <button id="timeline" aria-pressed={chart} onClick={() => change({ view: 'timeline' })}>
                  <ChartGantt />
                  Timeline
                </button>
              </div>
            </div>
            <div className="line">
              <span role="status" id="count">
                {!chart && limit < count ? limit + ' of ' : ''}
                {countText}
                {chart ? ' in view' : ''}
                <span className="sr-only">
                  , {current.length} in outage, sorted by {sorts[view.sort as keyof typeof sorts]}{' '}
                  {view.order === 'desc' ? 'descending' : 'ascending'}
                </span>
              </span>
              {(filterCount > 0 || view.q) && (
                <button
                  id="reset"
                  onClick={() => {
                    change({ ...defaults, view: view.view });
                    query.current?.focus();
                  }}
                >
                  Clear filters
                </button>
              )}
              <label className="sort">
                <ArrowUpDown />
                <select
                  aria-label="Sort schedule"
                  value={view.sort}
                  onChange={(e) => change({ sort: e.target.value, order: 'asc' })}
                >
                  {Object.entries(sorts).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <button
                aria-label={'Sort ' + (view.order === 'asc' ? 'descending' : 'ascending')}
                onClick={() => change({ order: view.order === 'asc' ? 'desc' : 'asc' })}
              >
                {view.order === 'asc' ? '↑' : '↓'}
              </button>
              <button
                id="copy"
                aria-live="polite"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(location.href);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1800);
                  } catch {
                    window.prompt('Copy this view', location.href);
                  }
                }}
              >
                <Link2 />
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>
            {chart && (
              <>
                <div id="period">
                  <button
                    aria-label="Previous four months"
                    disabled={block === min}
                    onClick={() => change({ period: boundary(block - 1) })}
                  >
                    <ChevronLeft />
                  </button>
                  <strong aria-live="polite">{blockName(block)}</strong>
                  <button
                    aria-label="Next four months"
                    disabled={block === max}
                    onClick={() => change({ period: boundary(block + 1) })}
                  >
                    <ChevronRight />
                  </button>
                </div>
                <p id="hint">Stripes show when refueling could start.</p>
              </>
            )}
            <div ref={list} id="rows" className={chart ? 'chart' : ''}>
              {visible.map((u, i) => {
                const hidden = !chart && i >= limit;
                return (
                  <Fragment key={u.unitId}>
                    {!chart && view.sort === 'window' && (!i || group(u) !== group(visible[i - 1])) && (
                      <div className="month" hidden={hidden}>
                        {group(u)}
                        {u.forecast && !u.forecast.dueNow ? ' · Possible starts' : ''}
                      </div>
                    )}
                    <UnitRow
                      unit={u}
                      asOf={asOf}
                      hidden={hidden}
                      block={chart ? block : undefined}
                      select={setSelected}
                    />
                  </Fragment>
                );
              })}
            </div>
            {!count && (
              <div id="empty" role="status">
                {nearest !== undefined ? (
                  <>
                    <p>
                      {outside} forecast{outside === 1 ? '' : 's'} outside these months.
                    </p>
                    <button
                      className="action"
                      onClick={() => {
                        change({ period: boundary(nearest) });
                        document.getElementById('timeline')?.focus();
                      }}
                    >
                      Show {blockName(nearest)} →
                    </button>
                  </>
                ) : future.length ? (
                  'No forecast dates available for these units.'
                ) : current.length ? (
                  'See matching units in the outage report.'
                ) : (
                  'No matching units. Try a different plant or clear the filters.'
                )}
              </div>
            )}
            {!chart && limit < count && (
              <div className="more">
                <button className="action" onClick={() => showMore(10)}>
                  Show {Math.min(10, count - limit)} more ↓
                </button>
                {count - limit > 10 && (
                  <button onClick={() => showMore(count - limit)}>Show all {count}</button>
                )}
              </div>
            )}
          </section>
        </div>
      )}
      <dialog onClose={() => setSelected(null)} ref={dialog} aria-labelledby="plantName">
        <form method="dialog">
          <button aria-label="Close plant details">
            <X />
          </button>
        </form>
        {selected && (
          <>
            <small>Plant report · {formatLongDate(asOf)}</small>
            <h2 id="plantName">{selected.plantName}</h2>
            <div id="siblings">
              <p>
                {local(selected)} · {selected.operator}
              </p>
              {[
                selected,
                ...units.filter((u) => u.plantSlug === selected.plantSlug && u.unitId !== selected.unitId),
              ].map((u) => (
                <article key={u.unitId}>
                  {u === selected && <small>Selected unit</small>}
                  <strong>{nameOf(u)}</strong>
                  <p>
                    {power(u)}
                    <br />
                    {u.current
                      ? outageTypeLabel(u.current.type) + ' · ' + currentLabel(u, asOf)
                      : 'Possible start · ' + forecastLabel(u)}
                    {!u.current && u.forecast?.durationDays
                      ? ' · Typically ' + u.forecast.durationDays + ' days'
                      : ''}
                  </p>
                </article>
              ))}
              <Links unit={selected} />
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
