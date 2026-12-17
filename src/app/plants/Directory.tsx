"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";

type Group = {
  code: string;
  name: string;
  slug: string;
  plants: {
    id: string;
    name: string;
    city: string;
    operator: string;
    units: number;
    restarting: boolean;
  }[];
};
export default function Directory({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("");
  const term = query.trim().toLowerCase();
  const results = groups
    .filter((g) => !state || g.code === state)
    .map((g) => ({
      ...g,
      plants: g.plants.filter(
        (p) =>
          g.code.toLowerCase() === term ||
          [p.name, p.id.replaceAll("-", " "), p.city, p.operator, g.name].some(
            (v) => v.toLowerCase().includes(term),
          ),
      ),
    }))
    .filter((g) => g.plants.length);
  const count = results.reduce((n, g) => n + g.plants.length, 0);
  return (
    <div className="crew-wrap">
      <div className="plant-find" role="search" aria-label="Plants">
        <label>
          <Search aria-hidden size={21} />
          <input
            type="search"
            aria-label="Plant, city or operator"
            placeholder="Plant, city or operator"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          aria-label="Filter by state"
          value={state}
          onChange={(e) => setState(e.target.value)}
        >
          <option value="">All states</option>
          {groups.map((g) => (
            <option key={g.code} value={g.code}>
              {g.name}
            </option>
          ))}
        </select>
        <div>
          <span role="status">
            {count} {count === 1 ? "plant" : "plants"}
          </span>
          {(state || query) && (
            <button
              onClick={() => {
                setQuery("");
                setState("");
              }}
            >
              Clear filters
            </button>
          )}
        </div>
      </div>
      {!count && (
        <p className="py-10">
          No plants match these filters. Try a different name or state.
        </p>
      )}
      {results.map((g) => (
        <section key={g.code} className="plant-group">
          <div>
            <h2>{g.name}</h2>
            <Link href={"/jobs/" + g.slug}>{g.name} jobs →</Link>
          </div>
          <ul>
            {g.plants.map((p) => (
              <li key={p.id}>
                <Link
                  className="plant-line"
                  href={"/plants/" + p.id}
                  prefetch={false}
                >
                  <span>
                    <strong>{p.name}</strong>
                    {p.city}, {g.code}
                  </span>
                  <span>{p.operator}</span>
                  <span>
                    {p.restarting && <b>Restarting · </b>}
                    {p.units} {p.units === 1 ? "reactor" : "reactors"}
                  </span>
                  <ArrowUpRight aria-hidden size={22} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
