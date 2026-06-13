import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — Software Architecture & Data/AI Engineering`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: "80px",
          background: "#F8FAFC",
          color: "#0F172A",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#EEF2FF",
            padding: "10px 18px",
            borderRadius: 10,
            color: "#4F46E5",
            fontSize: 24,
            fontFamily: "ui-monospace, monospace",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#4F46E5",
              marginRight: 14,
            }}
          />
          {profile.status}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              color: "#0F172A",
              marginBottom: 28,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#64748B",
              lineHeight: 1.4,
              maxWidth: 1000,
              display: "flex",
            }}
          >
            {profile.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            color: "#64748B",
            fontSize: 22,
            fontFamily: "ui-monospace, monospace",
          }}
        >
          <div
            style={{
              width: 44,
              height: 4,
              background: "#4F46E5",
              borderRadius: 2,
              marginRight: 16,
            }}
          />
          <span>Fachrudin Nur Alfiansyah</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
