import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#10141C",
          borderRadius: "6px",
          padding: "4px",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "18px",
            borderRadius: "2px",
            overflow: "hidden",
          }}
        >
          <div style={{ flex: 1, background: "#1F3BFF" }} />
          <div style={{ flex: 1, background: "#FFD23F" }} />
          <div style={{ flex: 1, background: "#25D366" }} />
        </div>
        <div
          style={{
            width: "8px",
            height: "3px",
            background: "#FFFFFF",
            borderRadius: "2px",
            alignSelf: "center",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
