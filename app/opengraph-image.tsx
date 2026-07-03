import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0A0A0A";
const PAPER = "#F5F3EE";
const ACCENT = "#0034FF";

/** Registration cross — the site's crop-mark motif */
function Cross() {
  return (
    <div style={{ display: "flex", position: "relative", width: 18, height: 18 }}>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 8,
          top: 0,
          width: 2,
          height: 18,
          background: "rgba(10,10,10,0.3)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 0,
          top: 8,
          width: 18,
          height: 2,
          background: "rgba(10,10,10,0.3)",
        }}
      />
    </div>
  );
}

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
          background: PAPER,
          padding: "64px 72px",
          fontFamily: "Inter Tight",
        }}
      >
        {/* Top row: crosses + monogram + availability */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <Cross />
            <div
              style={{
                display: "flex",
                color: INK,
                fontSize: 30,
                fontWeight: 500,
                letterSpacing: "-1px",
              }}
            >
              <span style={{ display: "flex" }}>T</span>
              <span style={{ display: "flex", fontStyle: "italic", color: ACCENT }}>A</span>
              <span style={{ display: "flex" }}>H</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                color: "rgba(10,10,10,0.5)",
                fontSize: 19,
                letterSpacing: "3px",
                textTransform: "uppercase",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: 12,
                  height: 12,
                  borderRadius: 12,
                  background: ACCENT,
                }}
              />
              Available — Jakarta / Remote
            </div>
            <Cross />
          </div>
        </div>

        {/* The thesis */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: INK,
            fontSize: 92,
            fontWeight: 500,
            lineHeight: 1.02,
            letterSpacing: "-4px",
          }}
        >
          <div style={{ display: "flex" }}>Code moves fast now.</div>
          <div style={{ display: "flex", fontStyle: "italic", color: ACCENT }}>
            Taste doesn&apos;t.
          </div>
          <div style={{ display: "flex" }}>I bring both.</div>
        </div>

        {/* Bottom rule + meta */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              height: 2,
              background: "rgba(10,10,10,0.14)",
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                color: INK,
                fontSize: 26,
                fontWeight: 500,
              }}
            >
              {siteConfig.name}
              <span
                style={{
                  display: "flex",
                  color: "rgba(10,10,10,0.45)",
                  marginLeft: 16,
                }}
              >
                — {siteConfig.jobTitle}, AI in the loop
              </span>
            </div>
            <div
              style={{
                display: "flex",
                color: ACCENT,
                fontSize: 24,
                fontWeight: 500,
              }}
            >
              workwithtoph.xyz
            </div>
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
