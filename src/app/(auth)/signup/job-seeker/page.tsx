import { PublicAuth } from "@/components/auth/PublicAuth";
import Link from "next/link";
import { JobSeekerSignupForm } from "@/components/auth/JobSeekerSignupForm";
import { AuthError } from "@/components/auth/AuthShared";
import { withRedirect } from "@/lib/redirects";

export const metadata = {
  title: "Job Seeker Sign Up — Nuclear Hustle",
  description: "Create your job seeker account on Nuclear Hustle",
};

export default async function JobSeekerSignupPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; error?: string }>;
}) {
  const { redirect, error } = await searchParams;

  return (
    <PublicAuth
      panel="seeker"
      title="Find work"
      intro="Save jobs, reuse your resume and track your applications."
    >
      <h2 className="auth-subtitle">Create a job seeker account</h2>
      {error ? (
        <div className="mb-6">
          <AuthError>{error}</AuthError>
        </div>
      ) : null}

      <JobSeekerSignupForm redirect={redirect} />

      <div className="mt-5 space-y-1">
        <p className="font-sans text-sm text-secondary">
          Hiring instead?{" "}
          <Link
            href={withRedirect("/signup/employer", redirect)}
            className="font-semibold text-ink underline underline-offset-2"
          >
            Employer sign up →
          </Link>
        </p>
        <p className="font-sans text-sm text-secondary">
          Have an account?{" "}
          <Link
            href={withRedirect("/login", redirect)}
            className="font-semibold text-ink underline underline-offset-2"
          >
            Log in →
          </Link>
        </p>
      </div>
    </PublicAuth>
  );
}
