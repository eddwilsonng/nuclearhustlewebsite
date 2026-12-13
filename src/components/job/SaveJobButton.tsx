"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { useSavedJobs } from "./SavedJobs";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const SaveJobModal = dynamic(
  () => import("./SaveJobModal").then((m) => m.SaveJobModal),
  { ssr: false },
);

interface SaveJobButtonProps {
  jobSlug: string;
  jobId: string;
  initialSaved?: boolean;
  isAuthenticated?: boolean;
  showLabel?: boolean;
  /**
   * Job detail page only: finish a save the visitor started before signing up
   * (`?intent=save`, carried through signup by SaveJobModal).
   */
  completeSaveIntent?: boolean;
  className?: string;
}

export function SaveJobButton({
  jobSlug,
  jobId,
  initialSaved = false,
  isAuthenticated = false,
  showLabel = false,
  completeSaveIntent = false,
  className = "",
}: SaveJobButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const account = useSavedJobs();
  const signedIn = !!account || isAuthenticated;
  const [localSaved, setLocalSaved] = useState(initialSaved);
  const saved = account ? account.slugs.has(jobSlug) : localSaved;
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const intentHandled = useRef(false);

  // The server re-renders with a fresh initialSaved after a refresh (e.g. the
  // other Save button on the page saved this job); follow it.
  const [syncedInitial, setSyncedInitial] = useState(initialSaved);
  if (syncedInitial !== initialSaved) {
    setSyncedInitial(initialSaved);
    setLocalSaved(initialSaved);
  }

  async function persist(nextSaved: boolean): Promise<boolean> {
    const res = await fetch("/api/jobs/save", {
      method: nextSaved ? "POST" : "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobSlug, jobId }),
    });
    if (res.status === 401) {
      setOpen(true);
      return false;
    }
    if (!res.ok) {
      setFailed(true);
      return false;
    }
    account?.setSaved(jobSlug, nextSaved);
    setLocalSaved(nextSaved);
    // The Saved page lists only saved jobs, so re-read it after a change.
    if (pathname === "/dashboard/saved") router.refresh();
    return true;
  }

  useEffect(() => {
    if (!completeSaveIntent || !signedIn || intentHandled.current) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("intent") !== "save") return;
    intentHandled.current = true;
    params.delete("intent");
    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}`,
    );
    if (saved) return;
    fetch("/api/jobs/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobSlug, jobId }),
    })
      .then((res) => {
        if (!res.ok) {
          setFailed(true);
          return;
        }
        account?.setSaved(jobSlug, true);
        setLocalSaved(true);
        setNotice("Saved to your account.");
        router.refresh();
      })
      .catch(() => setFailed(true));
  }, [completeSaveIntent, signedIn, saved, account, jobSlug, jobId, router]);

  async function handleClick() {
    if (!signedIn) {
      setOpen(true);
      return;
    }
    setFailed(false);
    setLoading(true);
    setNotice(null);
    try {
      await persist(!saved);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button
        onClick={handleClick}
        disabled={loading}
        variant={showLabel ? "secondary" : "quiet"}
        size="compact"
        title={saved ? "Remove from saved jobs" : "Save job"}
        aria-pressed={saved}
        aria-label={saved ? "Unsave job" : "Save job"}
        className={cn("relative z-10", className)}
      >
        <Star
          size={16}
          aria-hidden="true"
          className={saved ? "fill-signal text-ink" : "text-secondary"}
        />
        {showLabel && (saved ? "Saved" : "Save")}
      </Button>
      {failed && (
        <span role="alert" className="text-sm">
          Couldn’t update saved jobs. Try again.
        </span>
      )}
      {completeSaveIntent ? (
        <span role="status" aria-live="polite" className="sr-only">
          {notice}
        </span>
      ) : null}
      {open ? (
        <SaveJobModal
          open={open}
          onOpenChange={setOpen}
          redirectPath={`/job/${jobSlug}?intent=save`}
        />
      ) : null}
    </>
  );
}
