import { PublicAuth } from "@/components/auth/PublicAuth";
import Link from "next/link";
import { getUser } from "@/lib/auth/actions";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata = {
  title: "Choose a new password — Nuclear Hustle",
};

export default async function ResetPasswordPage() {
  const user = await getUser();

  if (!user)
    return (
      <PublicAuth
        title="Link expired"
        intro="This link is invalid, expired or already used. Request another one to continue."
      >
        <Link href="/forgot-password">Request a new link →</Link>
      </PublicAuth>
    );
  return (
    <PublicAuth
      title="New password"
      intro="Choose a password with at least 8 characters."
    >
      <ResetPasswordForm />
    </PublicAuth>
  );
}
