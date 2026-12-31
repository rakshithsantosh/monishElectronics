import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";
export const alt = `LED & LCD TV Repair in ${siteConfig.city} | ${siteConfig.businessName}`;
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#EEF1F5",
          color: "#10141C",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", width: "100%", height: "12px" }}>
          <div style={{ flex: 1, background: "#1F3BFF" }} />
          <div style={{ flex: 1, background: "#FFD23F" }} />
          <div style={{ flex: 1, background: "#25D366" }} />
          <div style={{ flex: 1, background: "#10141C" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: "#1F3BFF",
            }}
          >
            {siteConfig.businessName}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#10141C",
            }}
          >
            {`LED & LCD TV Repair in ${siteConfig.city}`}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#4A5568",
            }}
          >
            You approve the price before we start. Chat on WhatsApp.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#10141C",
            fontWeight: 600,
          }}
        >
          <span>{siteConfig.address}</span>
          <span>{siteConfig.phoneDisplay}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
