import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "GroNiq: Accounts + AI. GST-ready books with AI built in.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/groniq-mark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: "72px",
        background: "linear-gradient(135deg, #04222b 0%, #062f3a 55%, #0a6872 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 44, fontWeight: 700 }}>
          <span style={{ color: "#3dbab8" }}>GroNiq</span>
          <span
            style={{
              fontSize: 20,
              background: "#f8b030",
              color: "#04222b",
              padding: "4px 10px",
              borderRadius: 8,
            }}
          >
            +AI
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Accounts kept right.</div>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#ffd27a" }}>
            AI that helps you grow.
          </div>
          <div style={{ marginTop: 26, fontSize: 28, color: "#d3f1ef", opacity: 0.85 }}>
            GST-ready accounting for Indian businesses, with answers you can check.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#a7e3e0" }}>groniq.ai · A product of Delta Infosoft</div>
      </div>
      <img src={logoSrc} width={340} height={304} alt="" style={{ alignSelf: "center", marginLeft: 40 }} />
    </div>,
    size,
  );
}
