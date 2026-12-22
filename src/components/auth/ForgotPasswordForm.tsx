"use client";

import { useActionState } from "react";
import { PublicAuth } from "./PublicAuth";
import Link from "next/link";
import { requestPasswordReset, type ActionState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/Button";
import { FormStatus, TextField } from "@/components/ui/Field";
import { AuthError } from "./AuthShared";

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState<ActionState, FormData>(
    requestPasswordReset,
    {},
  );

  if (state.success) {
    return (
      <PublicAuth title="Check your inbox" intro="Check your spam folder too.">
        <div className="space-y-6">
          <FormStatus>
            If an account exists for that email, we sent a reset link. Open the
            link in this browser.
          </FormStatus>
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center font-sans text-sm font-semibold text-ink underline underline-offset-2"
          >
            Back to log in
          </Link>
        </div>
      </PublicAuth>
    );
  }

  return (
    <PublicAuth
      title="Reset password"
      intro="Enter your email to request a reset link."
    >
      <form action={formAction} className="space-y-4" noValidate>
        {state.error && <AuthError>{state.error}</AuthError>}

        <TextField
          id="email"
          label="Email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={state.values?.email}
          error={state.fieldErrors?.email}
        />

        <Button type="submit" variant="primary" fullWidth disabled={isPending}>
          {isPending ? "Sending…" : "Send reset link"}
        </Button>
      </form>
      <p className="mt-6 text-sm">
        <Link href="/login">Back to login →</Link>
      </p>
    </PublicAuth>
  );
}
