import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "56px",
          background: "linear-gradient(180deg, #f7f4ee 0%, #f1ede5 100%)",
          color: "#111827",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            border: "1px solid rgba(17, 24, 39, 0.12)",
            borderRadius: "32px",
            background: "rgba(255, 255, 255, 0.84)",
            padding: "48px",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 22,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            <span>{siteConfig.name}</span>
            <span style={{ color: "#1f4f79" }}>Portfolio</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div
              style={{
                fontSize: 64,
                lineHeight: 1.05,
                fontWeight: 700,
                maxWidth: "820px",
              }}
            >
              {siteConfig.role}
            </div>
            <div
              style={{
                fontSize: 28,
                lineHeight: 1.4,
                color: "#475569",
                maxWidth: "860px",
              }}
            >
              {siteConfig.tagline}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              fontSize: 24,
            }}
          >
            <span>{siteConfig.education.school}</span>
            <span>{siteConfig.phone ?? siteConfig.email}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
