import { ImageResponse } from "next/og";

import { OG_IMAGE, SITE } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = OG_IMAGE.alt;

// next/og cannot read CSS variables, so the theme colors from globals.css are repeated here.
export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "linear-gradient(135deg, #2a1300 0%, #0c0c0d 55%)",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 26,
          letterSpacing: 6,
          textTransform: "uppercase",
          color: "#f97316",
          marginBottom: 28,
        }}
      >
        {OG_IMAGE.eyebrow}
      </div>

      <div style={{ display: "flex", fontSize: 92, fontWeight: 700, color: "#f4f4f5", lineHeight: 1.05 }}>
        {SITE.name}
      </div>

      <div style={{ display: "flex", fontSize: 40, fontWeight: 600, marginTop: 18, color: "#a1a1aa" }}>
        {OG_IMAGE.tagline}
      </div>

      <div style={{ display: "flex", marginTop: 56, gap: 16 }}>
        {OG_IMAGE.chips.map((chip) => (
          <div
            key={chip}
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 10,
              border: "2px solid rgba(249,115,22,0.5)",
              color: "#fdba74",
              fontSize: 22,
            }}
          >
            {chip}
          </div>
        ))}
      </div>
    </div>,
    { ...size },
  );
}
