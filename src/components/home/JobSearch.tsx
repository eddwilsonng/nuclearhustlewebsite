import { ArrowRight, MapPin, Search } from "lucide-react";
export function JobSearch({
  states,
  filters,
  q,
  location,
}: {
  states: string[];
  filters: Record<string, string | null | undefined>;
  q?: string;
  location?: string;
}) {
  return (
    <form action="/jobs" method="get" role="search">
      <label>
        <Search aria-hidden size={20} />
        <input
          aria-label="Search jobs"
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Job title or company"
        />
      </label>
      <label>
        <MapPin aria-hidden size={20} />
        <input
          aria-label="City or state"
          type="search"
          name="location"
          defaultValue={location}
          list="crew-states"
          placeholder="City or state"
        />
      </label>
      <datalist id="crew-states">
        {states.map((state) => (
          <option key={state} value={state} />
        ))}
      </datalist>
      {Object.entries(filters).map(
        ([name, value]) =>
          value && <input key={name} type="hidden" name={name} value={value} />,
      )}

      <button className="crew-action">
        Search jobs <ArrowRight size={20} aria-hidden />
      </button>
    </form>
  );
}
