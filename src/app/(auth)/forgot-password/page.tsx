import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata = {
  title: "Reset password — Nuclear Hustle",
  description: "Request a password reset for your Nuclear Hustle account",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
