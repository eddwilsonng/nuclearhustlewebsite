import { JOB_DURATION_DAYS } from "@/lib/jobs/expiry";
import { PublicAuth } from "@/components/auth/PublicAuth";
import Link from "next/link";
import { EmployerSignupForm } from "@/components/auth/EmployerSignupForm";
import { AuthError } from "@/components/auth/AuthShared";
import {
  EMPLOYER_SETUP_STEPS,
  OnboardingSteps,
} from "@/components/auth/OnboardingSteps";
import { withRedirect } from "@/lib/redirects";

export const metadata = {
  title: "Employer Sign Up — Nuclear Hustle",
  description: "Create your employer account on Nuclear Hustle",
};

export default async function EmployerSignupPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; error?: string }>;
}) {
  const { redirect, error } = await searchParams;

  return (
    <PublicAuth
      panel="employer"
      title="Start hiring"
      intro={`List a US nuclear job for ${JOB_DURATION_DAYS} days, free. Choose where applications go.`}
    >
      <h2 className="auth-subtitle">Create an employer account</h2>
      <OnboardingSteps
        className="mb-4"
        steps={EMPLOYER_SETUP_STEPS}
        current={0}
      />
      {error ? (
        <div className="mb-6">
          <AuthError>{error}</AuthError>
        </div>
      ) : null}

      <EmployerSignupForm redirect={redirect} />

      <div className="mt-5 space-y-1">
        <p className="font-sans text-sm text-secondary">
          Looking for a job?{" "}
          <Link
            href={withRedirect("/signup/job-seeker", redirect)}
            className="font-semibold text-ink underline underline-offset-2"
          >
            Job seeker sign up →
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
