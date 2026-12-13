"use client";

import { Modal } from "@/components/ui/Dialog";
import { LinkButton } from "@/components/ui/LinkButton";
import { withRedirect } from "@/lib/redirects";

interface SaveJobModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Where to land after signing up or logging in, e.g. `/job/x?intent=save`. */
  redirectPath?: string;
}

export function SaveJobModal({
  open,
  onOpenChange,
  redirectPath,
}: SaveJobModalProps) {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      className="save-dialog"
      title="Save this job"
      description="Log in or create a free account to add this role to your saved jobs."
    >
      <div className="flex flex-col gap-2">
        <LinkButton
          href={withRedirect("/signup/job-seeker", redirectPath)}
          variant="primary"
          fullWidth
        >
          Create free account
        </LinkButton>
        <LinkButton
          href={withRedirect("/login", redirectPath)}
          variant="secondary"
          fullWidth
        >
          Log in
        </LinkButton>
        <button
          type="button"
          className="min-h-11 cursor-pointer text-sm underline underline-offset-2"
          onClick={() => onOpenChange(false)}
        >
          Keep browsing
        </button>
      </div>
    </Modal>
  );
}
