import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { roles, usd } from "./wages";

export const alt =
  "Nuclear Salary Guide 2026 | Median US annual wages for three nuclear occupations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  const mark = await readFile(
    join(process.cwd(), "public/crew/wordmark.svg"),
    "base64",
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "60px 70px",
        background: "#eeb85e",
        color: "#271339",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* ImageResponse renders native image elements. */}
        <img
          width={300}
          height={36}
          alt="Nuclear Hustle"
          src={"data:image/svg+xml;base64," + mark}
        />
        <span style={{ fontSize: 26, fontWeight: 700 }}>2026 EDITION</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 92,
          fontWeight: 800,
          letterSpacing: "-4px",
        }}
      >
        Nuclear salary guide
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          background: "#271339",
          color: "#fbf8f3",
          padding: "32px 42px",
          borderRadius: 24,
        }}
      >
        {roles.map((role, i) => (
          <div
            key={role.soc}
            style={{ display: "flex", flexDirection: "column", gap: 8 }}
          >
            <span style={{ fontSize: 60, fontWeight: 800 }}>
              {usd(role.median)}
            </span>
            <span style={{ fontSize: 26 }}>
              {i === 1 ? "Reactor operator" : role.name}
            </span>
          </div>
        ))}
      </div>
      <span style={{ fontSize: 25 }}>
        Median annual US wages · Bureau of Labor Statistics · May 2025
      </span>
    </div>,
    size,
  );
}
