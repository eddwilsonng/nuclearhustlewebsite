import type { ReactNode } from "react";
import { createClient, getRequestUser } from "@/lib/supabase/server";
import { SavedJobsProvider } from "./SavedJobs";

export async function SavedJobsBoundary({ children }: { children: ReactNode }) {
  const user = await getRequestUser();
  if (!user) return children;
  const client = await createClient();
  const { data, error } = await client
    .from("saved_jobs")
    .select("job_slug")
    .eq("user_id", user.id);
  if (error) return children;
  return (
    <SavedJobsProvider
      key={user.id}
      slugs={(data ?? []).map((row) => row.job_slug)}
    >
      {children}
    </SavedJobsProvider>
  );
}
