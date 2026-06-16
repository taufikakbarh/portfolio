import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const interTightMedium = await fetch(
    new URL("./InterTight-Medium.ttf", import.meta.url)
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "48px",
          background: "#0a0a0a",
          position: "relative",
          fontFamily: "Inter Tight",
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

        {/* Domain */}
        <div
          style={{
            display: "flex",
            color: "#ffffff",
            fontSize: "100px",
            fontWeight: 500,
            letterSpacing: "-3px",
          }}
        >
          workwithtoph.xyz
        </div>

        {/* CTA pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            background: "#9333ea",
            color: "#ffffff",
            fontSize: "32px",
            fontWeight: 500,
            padding: "22px 44px",
            borderRadius: "999px",
          }}
        >
          See my work
          <div style={{ display: "flex", fontSize: "34px" }}>→</div>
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
      ],
    }
  );
}
