import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function GoogleAuthButton({
  role,
  redirect,
  disabled,
}: {
  role?: "job_seeker" | "employer";
  redirect?: string;
  disabled?: boolean;
}) {
  return (
    <>
      {role ? <input type="hidden" name="role" value={role} /> : null}
      {redirect ? (
        <input type="hidden" name="redirect" value={redirect} />
      ) : null}
      <Button
        type="submit"
        className="auth-google"
        variant="secondary"
        fullWidth
        disabled={disabled}
      >
        <Image
          src="/crew/google-g.png"
          alt=""
          width={20}
          height={20}
          unoptimized
        />
        {role ? "Sign up with Google" : "Sign in with Google"}
      </Button>
    </>
  );
}

export function AuthDivider() {
  return (
    <div className="flex items-center gap-3">
      <div className="h-px flex-1 bg-rule" />
      <span className="font-mono text-xs uppercase tracking-widest text-secondary">
        or use email
      </span>
      <div className="h-px flex-1 bg-rule" />
    </div>
  );
}

export function AuthError({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="alert"
      className="border border-danger bg-danger-surface px-3 py-2.5 font-sans text-sm text-danger"
    >
      {children}
    </p>
  );
}
