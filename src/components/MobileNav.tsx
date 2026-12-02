"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { useState, type SVGProps } from "react";
import { signOut } from "@/lib/auth/actions";
import { LinkButton } from "@/components/ui/LinkButton";
import {
  COMPANIES_NAV,
  EMPLOYER_NAV,
  FIND_WORK_NAV,
  JOBS_NAV_GROUPS,
  POST_JOB_HREF,
  isNavItemActive,
  type NavItem,
} from "@/components/site-nav";

function MenuLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const active = isNavItemActive(pathname, item);

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`relative flex min-h-14 items-center border-b border-rule font-sans text-lg font-medium ${
        active ? "text-ink" : "text-secondary"
      }`}
    >
      {active ? (
        <span
          aria-hidden="true"
          className="absolute top-1/2 -left-4 h-4 w-0.5 -translate-y-1/2 bg-ink"
        />
      ) : null}
      {item.label}
    </Link>
  );
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function Section({
  label,
  items,
  pathname,
  onNavigate,
  first = false,
}: {
  label: string;
  items: readonly NavItem[];
  pathname: string;
  onNavigate: () => void;
  first?: boolean;
}) {
  return (
    <div>
      <p
        className={`pb-1 font-mono text-xs uppercase tracking-widest text-secondary ${first ? "pt-2" : "pt-6"}`}
      >
        {label}
      </p>
      {items.map((item) => (
        <MenuLink
          key={item.href}
          item={item}
          pathname={pathname}
          onNavigate={onNavigate}
        />
      ))}
    </div>
  );
}

export function MobileNav({
  isAuthed = false,
  role,
}: {
  isAuthed?: boolean;
  role?: "employer" | "job_seeker";
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className="ml-auto inline-flex size-11 items-center justify-center text-ink lg:hidden"
      >
        <span className="flex flex-col gap-1.5" aria-hidden="true">
          <span className="block h-px w-5 bg-ink" />
          <span className="block h-px w-5 bg-ink" />
          <span className="block h-px w-5 bg-ink" />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className="fixed inset-0 z-50 flex flex-col bg-canvas text-ink outline-none">
          <div className="flex h-16 items-center justify-between border-b border-rule px-6">
            <Dialog.Title className="font-sans text-base font-bold tracking-tight">
              <Link href="/" onClick={close}>
                Nuclear Hustle
              </Link>
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close menu"
              className="inline-flex min-h-11 items-center px-2 font-sans text-sm font-medium text-secondary hover:text-ink"
            >
              Close
            </Dialog.Close>
          </div>

          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col overflow-y-auto px-6 py-2"
          >
            <Section
              label="Find work"
              items={FIND_WORK_NAV}
              pathname={pathname}
              onNavigate={close}
              first
            />
            <Section
              label="Employers"
              items={EMPLOYER_NAV}
              pathname={pathname}
              onNavigate={close}
            />
            <div className="pt-6">
              <MenuLink
                item={COMPANIES_NAV}
                pathname={pathname}
                onNavigate={close}
              />
            </div>
            {JOBS_NAV_GROUPS.map((group, index) => (
              <Section
                key={group[0]?.href ?? index}
                label={index === 0 ? "Jobs" : index === 1 ? "By state" : "Fleet"}
                items={group}
                pathname={pathname}
                onNavigate={close}
              />
            ))}

            <div className="pt-6">
              <p className="pb-1 font-mono text-xs uppercase tracking-widest text-secondary">
                Community
              </p>
              <div className="flex flex-col gap-3 py-3">
                <a
                  href="https://www.facebook.com/groups/1086918477294291?utm_source=site&utm_medium=header&utm_campaign=community"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="inline-flex items-center gap-2 font-sans text-base text-secondary hover:text-ink"
                >
                  <FacebookIcon className="h-5 w-5" />
                  Join Facebook group
                </a>
                <a
                  href="https://www.linkedin.com/showcase/129954376?utm_source=site&utm_medium=header&utm_campaign=community"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="inline-flex items-center gap-2 font-sans text-base text-secondary hover:text-ink"
                >
                  <LinkedInIcon className="h-5 w-5" />
                  Follow on LinkedIn
                </a>
              </div>
            </div>

            <div className="mt-8">
              {isAuthed ? (
                <>
                  {(
                    (role === "employer"
                      ? [
                          { href: "/dashboard", label: "Dashboard", match: "exact" },
                          { href: "/dashboard/jobs", label: "Jobs", match: "prefix" },
                          { href: "/dashboard/applicants", label: "Applicants", match: "exact" },
                          { href: "/dashboard/settings", label: "Settings", match: "exact" },
                        ]
                      : [
                          { href: "/dashboard", label: "Dashboard", match: "exact" },
                          { href: "/dashboard/applications", label: "Applications", match: "exact" },
                          { href: "/dashboard/saved", label: "Saved jobs", match: "exact" },
                          { href: "/dashboard/settings", label: "Settings", match: "exact" },
                        ]) satisfies readonly NavItem[]
                  ).map((item) => (
                    <MenuLink
                      key={item.href}
                      item={item}
                      pathname={pathname}
                      onNavigate={close}
                    />
                  ))}
                  <form action={signOut}>
                    <button
                      type="submit"
                      className="flex min-h-12 w-full items-center border-b border-rule font-sans text-base text-danger"
                    >
                      Sign out
                    </button>
                  </form>
                </>
              ) : (
                pathname !== "/login" && (
                  <Link
                    href="/login"
                    onClick={close}
                    className="flex min-h-12 items-center border-b border-rule font-sans text-base text-ink"
                  >
                    Log in
                  </Link>
                )
              )}
            </div>
          </nav>

          <div className="flex flex-col gap-3 border-t border-rule px-6 py-5">
            <LinkButton href="/jobs" variant="primary" fullWidth onClick={close}>
              Browse jobs
            </LinkButton>
            <LinkButton
              href={POST_JOB_HREF}
              variant="secondary"
              fullWidth
              onClick={close}
            >
              Post a job
            </LinkButton>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
