import { ImageResponse } from "next/og";
export const alt =
  "Kirti Stainless Steel — Fabrication, Trading & Wholesale in Patna";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "70px",
        background: "#20312c",
        color: "#f5f3e9",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 20,
          letterSpacing: 5,
          color: "#d5b49c",
        }}
      >
        FABRICATION · TRADING · WHOLESALE
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 86, fontWeight: 700 }}>
          KIRTI
        </div>
        <div style={{ display: "flex", fontSize: 52 }}>STAINLESS STEEL</div>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "2px solid #657568",
          paddingTop: 25,
          fontSize: 24,
        }}
      >
        Strong foundations. Refined details. · Patna, Bihar
      </div>
    </div>,
    size,
  );
}
