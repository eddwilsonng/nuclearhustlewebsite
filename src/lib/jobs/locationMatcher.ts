import { normalizeStateSlug, getStateBySlug } from "../states";

// Match whole state codes so "IN" doesn't match every town ending in "in".
export function locationMatcher(input: string) {
  const query = input.trim().toLowerCase();
  const slug = normalizeStateSlug(query);
  const state = slug && getStateBySlug(slug);
  if (!state)
    return (location: string) => location.toLowerCase().includes(query);
  const code = new RegExp("(?:^|[,;]\\s*| - )" + state.code + "\\b", "i");
  const name = new RegExp("\\b" + state.name + "\\b", "i");
  return (location: string) => code.test(location) || name.test(location);
}
