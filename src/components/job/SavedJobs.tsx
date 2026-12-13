"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type SavedJobs = {
  slugs: ReadonlySet<string>;
  setSaved: (slug: string, saved: boolean) => void;
};

const SavedContext = createContext<SavedJobs | null>(null);

export function useSavedJobs() {
  return useContext(SavedContext);
}

export function SavedJobsProvider({
  slugs,
  children,
}: {
  slugs: string[];
  children: ReactNode;
}) {
  const [previous, setPrevious] = useState(slugs);
  const [saved, setSaved] = useState(() => new Set(slugs));
  if (previous !== slugs) {
    setPrevious(slugs);
    setSaved(new Set(slugs));
  }
  const value = useMemo(
    () => ({
      slugs: saved,
      setSaved(slug: string, active: boolean) {
        setSaved((current) => {
          const next = new Set(current);
          if (active) next.add(slug);
          else next.delete(slug);
          return next;
        });
      },
    }),
    [saved],
  );
  return (
    <SavedContext.Provider value={value}>{children}</SavedContext.Provider>
  );
}
