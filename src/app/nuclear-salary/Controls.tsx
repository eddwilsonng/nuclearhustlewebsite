"use client";
import { useState, useSyncExternalStore } from "react";
import { roles, series, states, usd, years } from "./wages";

const subscribe = () => () => {};
function useInteractive() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function Citation({ text }: { text: string }) {
  const ready = useInteractive();
  const [status, set] = useState<"copy" | "done" | "manual">("copy");
  if (!ready) return null;
  return (
    <>
      <button
        type="button"
        aria-live="polite"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            set("done");
            setTimeout(() => set("copy"), 2200);
          } catch {
            set("manual");
          }
        }}
      >
        {status === "done" ? "Copied" : "Copy citation"}
      </button>
      {status === "manual" && (
        <textarea
          aria-label="Citation to copy"
          readOnly
          value={text}
          onFocus={(e) => e.target.select()}
        />
      )}
    </>
  );
}

export function StateTable() {
  const ready = useInteractive();
  const [order, sort] = useState({ key: "area", ascending: true });
  const rows = [...states].sort((a, b) => {
    const dir = order.ascending ? 1 : -1;
    if (order.key === "area") return dir * a.area.localeCompare(b.area);
    if (a.median === null || b.median === null)
      return Number(a.median === null) - Number(b.median === null);
    return dir * (a.median - b.median);
  });
  const heading = (key: string, label: string) => {
    const active = key === order.key;
    return (
      <th
        scope="col"
        aria-sort={
          active ? (order.ascending ? "ascending" : "descending") : undefined
        }
      >
        {ready ? (
          <button
            type="button"
            onClick={() =>
              sort({
                key,
                ascending: active ? !order.ascending : key === "area",
              })
            }
          >
            {label}{" "}
            <span aria-hidden="true">
              {active ? (order.ascending ? "↑" : "↓") : "↕"}
            </span>
          </button>
        ) : (
          label
        )}
      </th>
    );
  };
  return (
    <table>
      <caption>Nuclear engineers · May 2025 annual medians (USD)</caption>
      <thead>
        <tr>
          {heading("area", "State or DC")}
          {heading("median", "Median")}
          <th scope="col">vs. US median</th>
          <th scope="col">Below ← US median → Above</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ area, median }) => {
          const id = "state-" + area.toLowerCase().replaceAll(" ", "-");
          const diff = median === null ? null : median - roles[0].median;
          return (
            <tr key={id} id={id}>
              <th scope="row">
                <a href={"#" + id}>{area}</a>
              </th>
              <td>{median === null ? "Unavailable" : usd(median)}</td>
              <td>
                {diff === null
                  ? "—"
                  : (diff > 0 ? "+" : diff < 0 ? "−" : "") +
                    usd(Math.abs(diff))}
              </td>
              <td>
                {diff !== null && (
                  <div aria-hidden="true" className="delta">
                    <i
                      className={diff < 0 ? "below" : ""}
                      style={{
                        [diff < 0 ? "right" : "left"]: "50%",
                        width: Math.abs(diff) / 1240 + "%",
                      }}
                    />
                  </div>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
export function HistoryPlot() {
  const ready = useInteractive();
  const [index, select] = useState(0);
  const points = series[index].map((value, i) => ({
    value,
    x: 42 + 95 * i,
    y: 222 - (value - 90000) / 250,
  }));
  return (
    <figure>
      <figcaption aria-live="polite">
        {roles[index].name} · US median annual wage
      </figcaption>
      <svg className="graph" viewBox="0 0 462 265" aria-hidden="true">
        {[62, 102, 142, 182].map((y) => (
          <path
            key={y}
            d={"M15 " + y + "H445"}
            stroke="#986a2b"
            strokeDasharray="4 5"
          />
        ))}
        <polyline
          points={points.map((p) => p.x + "," + p.y).join(" ")}
          fill="none"
          stroke="currentColor"
          strokeWidth={5}
        />
        {points.map(({ x, y, value }, i) => (
          <g key={x} fill="currentColor" textAnchor="middle">
            <circle cx={x} cy={y} r={7} />
            <text x={x} y={y - 17} fontWeight={800}>
              {usd(value)}
            </text>
            <text x={x} y={248}>
              {years[i]}
            </text>
          </g>
        ))}
      </svg>
      {ready && (
        <div
          className="switch"
          role="group"
          aria-label="Occupation for history chart"
        >
          {roles.map(({ short }, i) => (
            <button
              type="button"
              key={short}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              {short}
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
