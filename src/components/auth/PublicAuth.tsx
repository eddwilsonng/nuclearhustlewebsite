import Image from "next/image";
import Link from "next/link";
import "@/app/crew.css";
import "./public-auth.css";

const proof = {
  signup: (
    <>
      <strong>Meet the community</strong>
      <a href="https://www.facebook.com/groups/1086918477294291">
        Facebook group →
      </a>
      <a href="https://www.linkedin.com/showcase/129954376">LinkedIn →</a>
    </>
  ),
  seeker: (
    <>
      <strong>Looking for your next outage?</strong>
      <span>
        Compare estimated refueling dates before planning your next move.
      </span>
      <Link href="/outages">Explore the outage schedule →</Link>
    </>
  ),
  employer: (
    <>
      <strong>Where your job appears</strong>
      <span>
        On the jobs board and matching state and role pages. Featured placement
        is optional.
      </span>
      <Link href="/pricing">Compare free and Featured listings →</Link>
    </>
  ),
};

export function PublicAuth({
  title,
  intro,
  panel,
  children,
}: {
  title: string;
  intro: string;
  panel?: keyof typeof proof;
  children: React.ReactNode;
}) {
  return (
    <div className={panel ? "crew public-auth auth-split" : "crew public-auth"}>
      <div className="auth-lead">
        <div>
          <div className="auth-title">
            <h1>{title}</h1>
            <Image
              src="/crew/helmet.svg"
              width={480}
              height={360}
              unoptimized
              alt=""
            />
          </div>
          <p>{intro}</p>
          {panel && <div className="auth-proof">{proof[panel]}</div>}
        </div>
      </div>
      <div className="auth-content">{children}</div>
    </div>
  );
}
