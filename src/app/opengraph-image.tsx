import { ImageResponse } from "next/og";

export const alt = "Nathan Chung, software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background: "#111827",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 6,
            textTransform: "uppercase",
            backgroundImage: "linear-gradient(90deg, #6ee7b7, #38bdf8)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          nathanchung.vercel.app
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, marginTop: 24 }}>
          Nathan Chung
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 36,
            color: "rgba(255,255,255,0.65)",
            marginTop: 20,
            maxWidth: 900,
            lineHeight: 1.35,
          }}
        >
          CS @ Texas A&M · ex-AMD SWE intern · backend systems, AI tooling and
          Apache Arrow contributor
        </div>
        <div
          style={{
            display: "flex",
            height: 10,
            width: 260,
            marginTop: 56,
            borderRadius: 999,
            backgroundImage: "linear-gradient(90deg, #6ee7b7, #38bdf8)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
