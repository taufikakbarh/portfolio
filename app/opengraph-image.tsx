import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [interTightMedium, interTightMediumItalic] = await Promise.all([
    fetch(new URL("./InterTight-Medium.ttf", import.meta.url)).then((res) =>
      res.arrayBuffer()
    ),
    fetch(new URL("./InterTight-MediumItalic.ttf", import.meta.url)).then(
      (res) => res.arrayBuffer()
    ),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          padding: "80px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Purple glow */}
        <div
          style={{
            position: "absolute",
            bottom: "-280px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "1000px",
            height: "700px",
            background:
              "radial-gradient(ellipse at center, rgba(147,51,234,0.45) 0%, rgba(147,51,234,0.10) 45%, transparent 70%)",
            display: "flex",
          }}
        />

        {/* Top row: monogram + label */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "18px",
              background: "#9333ea",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "34px",
              fontFamily: "Inter Tight",
              fontWeight: 500,
              letterSpacing: "-2px",
            }}
          >
            <span style={{ display: "flex" }}>T</span>
            <span style={{ display: "flex", fontStyle: "italic" }}>A</span>
            <span style={{ display: "flex" }}>H</span>
          </div>
          <div
            style={{
              display: "flex",
              color: "rgba(255,255,255,0.45)",
              fontSize: "20px",
              letterSpacing: "6px",
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <div
            style={{
              display: "flex",
              color: "#ffffff",
              fontSize: "82px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-2px",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              color: "rgba(255,255,255,0.7)",
              fontSize: "34px",
              fontWeight: 500,
            }}
          >
            <div
              style={{
                width: "44px",
                height: "4px",
                borderRadius: "2px",
                background: "#9333ea",
                display: "flex",
              }}
            />
            {siteConfig.jobTitle}
          </div>
          <div
            style={{
              display: "flex",
              color: "rgba(255,255,255,0.4)",
              fontSize: "26px",
              fontWeight: 400,
            }}
          >
            React · Next.js · TypeScript — 10+ years building frontends that last
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* CTA pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              background: "#9333ea",
              color: "#ffffff",
              fontSize: "26px",
              fontWeight: 500,
              padding: "18px 34px",
              borderRadius: "999px",
            }}
          >
            Let&apos;s work together
            <div style={{ display: "flex", fontSize: "28px" }}>→</div>
          </div>

          <div
            style={{
              display: "flex",
              color: "rgba(255,255,255,0.35)",
              fontSize: "24px",
              fontWeight: 500,
            }}
          >
            workwithtoph.xyz · Jakarta
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Inter Tight",
          data: interTightMedium,
          weight: 500,
          style: "normal",
        },
        {
          name: "Inter Tight",
          data: interTightMediumItalic,
          weight: 500,
          style: "italic",
        },
      ],
    }
  );
}
