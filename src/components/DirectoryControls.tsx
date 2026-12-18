'use client';

import { useRouter } from 'next/navigation';
import { ArrowRight, MapPin, Search } from 'lucide-react';

type Filters = Record<string, string>;

export function DirectorySearch({ path, filters, states, fixed }: {
  path: string;
  filters: Filters;
  states: { slug: string; name: string; count: number }[];
  fixed: boolean;
}) {
  const router = useRouter();
  return (
    <form action={path} role="search" className={fixed ? 'role-fixed' : undefined}
      onSubmit={event => {
        event.preventDefault();
        const query = new URLSearchParams();
        for (const [key, value] of new FormData(event.currentTarget)) {
          if (typeof value === 'string' && value.trim()) query.set(key, value.trim());
        }
        router.push(query.size ? path + '?' + query : path, { scroll: false });
      }}>
      <label>
        <Search size={20} aria-hidden />
        <input key={filters.q || ""} type="search" name="q" aria-label="Search jobs"
          placeholder="Job title or company" defaultValue={filters.q} />
      </label>
      {!fixed && (
        <label>
          <MapPin size={20} aria-hidden />
          <select name="location" id="state-filter" aria-label="State"
            value={filters.location || ''}
            onChange={event => event.currentTarget.form?.requestSubmit()}>
            <option value="">All states</option>
            {states.map(({ slug, name, count }) => (
              <option key={slug} value={slug}>{name} ({count})</option>
            ))}
          </select>
        </label>
      )}
      {filters.sort && <input type="hidden" name="sort" value={filters.sort} />}
      <button className="crew-action">Search jobs <ArrowRight size={20} aria-hidden /></button>
    </form>
  );
}

export function DirectorySort({ path, filters }: { path: string; filters: Filters }) {
  const router = useRouter();
  return (
    <select className="role-sort" aria-label="Sort jobs" value={filters.sort || 'recent'}
      onChange={event => {
        const query = new URLSearchParams(filters);
        if (event.target.value === 'recent') query.delete('sort');
        else query.set('sort', event.target.value);
        router.push(query.size ? path + '?' + query : path, { scroll: false });
      }}>
      <option value="recent">Recent</option>
      <option value="featured">Featured</option>
      <option value="alphabetical">A–Z</option>
    </select>
  );
}
