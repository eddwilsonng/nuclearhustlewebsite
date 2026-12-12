"use client";

import Image from "next/image";
import { ChevronDown, X, CircleUserRound } from "lucide-react";
import "./mobile-nav.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { useEffect, useState } from "react";
import { Facebook, Linkedin } from "@/components/SocialIcons";
import { signOut } from "@/lib/auth/actions";

import {
  COMPANIES_NAV,
  EMPLOYER_NAV,
  FIND_WORK_NAV,
  JOBS_NAV_GROUPS,
  POST_JOB_HREF,
  isNavItemActive,
  type NavItem,
} from "@/components/site-nav";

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

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const resized = () => {
      if (wide.matches) setOpen(false);
    };
    wide.addEventListener("change", resized);
    return () => wide.removeEventListener("change", resized);
  }, [open]);

  function renderLink(item: NavItem) {
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={close}
        aria-current={isNavItemActive(pathname, item) ? "page" : undefined}
      >
        {item.label}
        {item.description && <small>{item.description}</small>}
      </Link>
    );
  }
  function section(title: string, content: React.ReactNode) {
    return (
      <details name="mobile-sections">
        <summary>
          {title}
          <ChevronDown aria-hidden size={25} />
        </summary>
        <div className="mn-links">{content}</div>
      </details>
    );
  }
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className="ml-auto inline-flex size-11 items-center justify-center text-ink lg:hidden"
      >
        <span className="flex flex-col gap-1.5" aria-hidden>
          <span className="block h-0.5 w-6 bg-current" />
          <span className="block h-0.5 w-6 bg-current" />
          <span className="block h-0.5 w-6 bg-current" />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className="mn-sheet">
          <div className="mn-top">
            <Dialog.Title>
              <Link href="/" onClick={close}>
                <Image
                  src="/crew/helmet.svg"
                  width={64}
                  height={48}
                  alt=""
                  unoptimized
                />
                <Image
                  src="/crew/wordmark.svg"
                  width={172}
                  height={36}
                  alt="Nuclear Hustle"
                  unoptimized
                />
              </Link>
            </Dialog.Title>
            <Dialog.Close aria-label="Close menu">
              <X aria-hidden size={24} />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile">
            <div className="mn-list">
              {section("Find work", FIND_WORK_NAV.map(renderLink))}
              {section(
                "Jobs",
                <>
                  {renderLink(JOBS_NAV_GROUPS[0][0])}
                  <div className="mn-columns">
                    {JOBS_NAV_GROUPS.map((group, i) => (
                      <div key={group[0].href}>
                        <h3>{i === 0 ? "By role" : "By state"}</h3>
                        {group.slice(i === 0 ? 1 : 0).map(renderLink)}
                      </div>
                    ))}
                  </div>
                </>,
              )}
              {renderLink(COMPANIES_NAV)}
              {section("For employers", EMPLOYER_NAV.map(renderLink))}
              {isAuthed &&
                section(
                  "Account",
                  <>
                    {(
                      (role === "employer"
                        ? [
                            {
                              href: "/dashboard",
                              label: "Dashboard",
                              match: "exact",
                            },
                            {
                              href: "/dashboard/jobs",
                              label: "Jobs",
                              match: "prefix",
                            },
                            {
                              href: "/dashboard/applicants",
                              label: "Applicants",
                              match: "exact",
                            },
                            {
                              href: "/dashboard/settings",
                              label: "Settings",
                              match: "exact",
                            },
                          ]
                        : [
                            {
                              href: "/dashboard",
                              label: "Dashboard",
                              match: "exact",
                            },
                            {
                              href: "/dashboard/applications",
                              label: "Applications",
                              match: "exact",
                            },
                            {
                              href: "/dashboard/saved",
                              label: "Saved jobs",
                              match: "exact",
                            },
                            {
                              href: "/dashboard/settings",
                              label: "Settings",
                              match: "exact",
                            },
                          ]) satisfies readonly NavItem[]
                    ).map(renderLink)}
                    <form action={signOut}>
                      <button type="submit">Sign out</button>
                    </form>
                  </>,
                )}
            </div>
            {!isAuthed && pathname !== "/login" && (
              <Link className="mn-login" href="/login" onClick={close}>
                <CircleUserRound size={21} aria-hidden /> Log in
              </Link>
            )}
            <div className="mn-community">
              <h3>Join the crew</h3>
              <div>
                <a
                  href="https://www.facebook.com/groups/1086918477294291?utm_source=site&utm_medium=header&utm_campaign=community"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                >
                  <Facebook /> Facebook group
                </a>
                <a
                  href="https://www.linkedin.com/showcase/129954376?utm_source=site&utm_medium=header&utm_campaign=community"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                >
                  <Linkedin /> LinkedIn
                </a>
              </div>
            </div>
          </nav>
          <div className="mn-actions">
            <Link href="/jobs" onClick={close}>
              Browse jobs
            </Link>
            <Link href={POST_JOB_HREF} onClick={close}>
              Post a job for free
            </Link>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
