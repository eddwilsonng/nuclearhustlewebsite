import { PublicAuth } from "@/components/auth/PublicAuth";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";
import { AuthError } from "@/components/auth/AuthShared";

export const metadata = {
  title: "Log In - Nuclear Hustle",
  description: "Log in to your Nuclear Hustle account",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; error?: string }>;
}) {
  const params = await searchParams;
  const redirect = params.redirect;
  const error = params.error;
  const signupHref = redirect
    ? `/signup?redirect=${encodeURIComponent(redirect)}`
    : "/signup";

  return (
    <PublicAuth
      title="Log in"
      intro="Welcome back. Use your Nuclear Hustle account."
    >
      {error && (
        <div className="mb-6">
          <AuthError>{error}</AuthError>
        </div>
      )}
      <LoginForm redirect={redirect} />
      <p className="mt-6 text-sm">
        New here? <Link href={signupHref}>Create a free account →</Link>
      </p>
    </PublicAuth>
  );
}
