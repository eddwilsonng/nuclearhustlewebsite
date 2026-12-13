"use client";
import { Check, Link as LinkIcon } from "lucide-react";
import { useEffect, useState } from "react";

export function CopyJobLink({ url }: { url: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  const Icon = status === "copied" ? Check : LinkIcon;
  return (
    <div className="jd-copy-link">
      <button type="button" onClick={copy}>
        <Icon size={17} aria-hidden />
        <span aria-live="polite">
          {status === "copied" ? "Link copied" : "Copy link"}
        </span>
      </button>
      {status === "manual" && (
        <label>
          Copy this job link
          <input
            type="text"
            readOnly
            value={url}
            onFocus={(e) => e.target.select()}
            onClick={(e) => e.currentTarget.select()}
          />
        </label>
      )}
    </div>
  );
}
