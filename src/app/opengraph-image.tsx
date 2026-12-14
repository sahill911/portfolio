import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = `${portfolio.name}, ${portfolio.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "center",
        padding: 88,
        gap: 24,
        color: "#f1f5f9",
        backgroundColor: "#0f172a",
        backgroundImage: "radial-gradient(ellipse at 85% 4%, #16434b 0%, transparent 60%)",
      }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: 82, height: 82, border: "2px solid #5eead4", borderRadius: 22,
          color: "#5eead4", fontSize: 33,
        }}>{"</>"}</div>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4 }}>{portfolio.name}</div>
        <div style={{ fontSize: 34, color: "#a8becf" }}>{portfolio.role}</div>
      </div>
    ),
    size,
  );
}
