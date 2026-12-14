import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Delta iAccount + AI: your accounts, now with answers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const mark = await readFile(join(process.cwd(), "public/brand/iaccount-mark.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: "72px",
        background: "linear-gradient(135deg, #031f1e 0%, #062d2c 55%, #0b6968 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14, fontSize: 40, fontWeight: 700 }}>
          <span style={{ color: "#b3b3b3" }}>Delta</span>
          <span style={{ color: "#52c0c2" }}>iAccount</span>
          <span
            style={{
              fontSize: 20,
              background: "#4e9634",
              color: "white",
              padding: "4px 10px",
              borderRadius: 8,
            }}
          >
            +AI
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Books by iAccount.</div>
          <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#9dcf80" }}>
            Answers by AI.
          </div>
          <div style={{ marginTop: 26, fontSize: 28, color: "#d4f2f1", opacity: 0.85 }}>
            GST-ready accounting with DeltaIQ, the AI that shows its work.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#a9e4e3" }}>A product of Delta Infosoft · Ahmedabad</div>
      </div>
      <img src={markSrc} width={300} height={348} alt="" style={{ alignSelf: "center", marginLeft: 40 }} />
    </div>,
    size,
  );
}
