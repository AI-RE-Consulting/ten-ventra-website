import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { COPY } from "@/data/copy";
import { siteConfig } from "@/config/site";

// The card shown when a link to the site is shared (LinkedIn, X, Slack, iMessage).
export const alt = `${siteConfig.name}: real estate deal sourcing, done for you`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0c",
          color: "#f2efe7",
          padding: "72px 80px",
        }}
      >
        <img src={logoSrc} alt="" width={270} height={60} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -2.5, lineHeight: 1.08, maxWidth: 940 }}>
            {COPY.landing.headline}
          </div>
          <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.4, color: "rgba(242,239,231,0.7)", maxWidth: 900 }}>
            On market and off market, built around your buy box.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(242,239,231,0.2)",
            paddingTop: 28,
            fontSize: 24,
            color: "rgba(242,239,231,0.6)",
          }}
        >
          <span>tenventra.ai</span>
          <span>{siteConfig.email}</span>
        </div>
      </div>
    ),
    size,
  );
}
