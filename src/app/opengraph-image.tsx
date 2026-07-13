import { ImageResponse } from "next/og";

export const alt = "Hatef Rostamkhani — Architecting complexity into impact";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "68px 76px",
          color: "#f4f7fb",
          background: "#080b10",
          fontFamily: "Arial, sans-serif",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", width: 540, height: 540, right: -50, top: 45, border: "1px solid rgba(99,201,255,.18)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", width: 350, height: 350, right: 45, top: 140, border: "1px solid rgba(168,121,255,.2)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", width: 20, height: 20, right: 207, top: 305, background: "#63c9ff", borderRadius: "50%", boxShadow: "0 0 40px #63c9ff" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#9ba9b9" }}>
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#78e4bd" }} />
          The Systems Observatory
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 780 }}>
          <div style={{ fontSize: 30, color: "#cbd5e1", marginBottom: 18 }}>Hatef Rostamkhani</div>
          <div style={{ fontSize: 78, lineHeight: 0.98, letterSpacing: -4 }}>Architecting complexity into impact.</div>
          <div style={{ marginTop: 30, fontSize: 23, color: "#9ba9b9" }}>Hands-on Technology Leader · CTO · Technical Architect</div>
        </div>
      </div>
    ),
    size,
  );
}
