import { ImageResponse } from "next/og";

export const alt = "iAccount + AI by Delta Infosoft: your accounts, now with answers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background: "linear-gradient(135deg, #062830 0%, #0e3a46 55%, #136571 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="64" height="64" viewBox="0 0 32 32">
          <path d="M16 3 30 28H2Z" fill="#21a6b9" />
          <path d="M16 11.5 23.2 24.5H8.8Z" fill="#062830" />
        </svg>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
          <span style={{ color: "#5ee0ab" }}>i</span>Account
          <span style={{ fontSize: 22, color: "#86efc4", marginLeft: 8, marginTop: 4 }}>+AI</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Your accounts.</div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#86efc4" }}>
          Now with answers.
        </div>
        <div style={{ marginTop: 28, fontSize: 30, color: "#d5f5f8", opacity: 0.85 }}>
          GST-ready accounting with DeltaIQ, the AI that shows its work.
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#a1ebf2" }}>
        <span>Delta Infosoft · Ahmedabad · since 2010</span>
        <span>Alt+K to ask</span>
      </div>
    </div>,
    size,
  );
}
