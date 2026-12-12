import { POST_JOB_HREF } from "./site-nav";
import Link from "next/link";
import { MobileNav } from "./MobileNav";
import { UserMenu } from "./UserMenu";
import { DesktopNav } from "./DesktopNav";
import { StickyHeader } from "./StickyHeader";
import { createClient } from "@/lib/supabase/server";
import { LinkButton } from "@/components/ui/LinkButton";
import type { Profile } from "@/lib/types";

export async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile: Profile | null = null;
  if (user) {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();
    profile = (data as Profile) ?? null;
  }

  const isAuthed = !!user;

  return (
    <StickyHeader>
      <div className="site-navigation mx-auto flex h-16 max-w-6xl items-center gap-8 px-6">
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center font-sans text-base font-bold tracking-tight text-ink"
        >
          Nuclear Hustle
        </Link>

        <DesktopNav isAuthed={isAuthed}>
          {profile ? (
            <UserMenu user={user!} profile={profile} />
          ) : isAuthed ? (
            <LinkButton href="/onboarding" size="compact">
              Finish setup
            </LinkButton>
          ) : null}
        </DesktopNav>

        {!isAuthed && <Link className="mobile-post hidden" href={POST_JOB_HREF}>Post a job for free</Link>}
        <MobileNav isAuthed={isAuthed} role={profile?.role} />
      </div>
    </StickyHeader>
  );
}
