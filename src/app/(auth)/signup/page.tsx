import { JOB_DURATION_DAYS } from "@/lib/jobs/expiry";
import { PublicAuth } from "@/components/auth/PublicAuth";
import Link from "next/link";
import { withRedirect } from "@/lib/redirects";

export const metadata = {
  title: "Sign Up — Nuclear Hustle",
  description: "Create your Nuclear Hustle account",
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect } = await searchParams;

  return (
    <PublicAuth
      panel="signup"
      title="Join the crew"
      intro="Choose how you’ll use Nuclear Hustle. Both accounts are free."
    >
      <Link
        className="auth-choice"
        href={withRedirect("/signup/job-seeker", redirect)}
      >
        <span>
          <strong>I’m looking for a job</strong>Save jobs, apply with your
          resume and track applications.
        </span>
        <span aria-hidden="true">→</span>
      </Link>
      <Link
        className="auth-choice"
        href={withRedirect("/signup/employer", redirect)}
      >
        <span>
          <strong>I’m hiring</strong>List a role for {JOB_DURATION_DAYS} days
          for free and manage applicants.
        </span>
        <span aria-hidden="true">→</span>
      </Link>
      <p className="mt-6 text-sm">
        Already have an account?{" "}
        <Link href={withRedirect("/login", redirect)}>Log in →</Link>
      </p>
    </PublicAuth>
  );
}
