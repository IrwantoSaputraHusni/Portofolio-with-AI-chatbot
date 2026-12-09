import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LINE = "rgba(255,255,255,0.07)";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "#07080a",
        backgroundImage: `linear-gradient(to right, ${LINE} 1px, transparent 1px), linear-gradient(to bottom, ${LINE} 1px, transparent 1px)`,
        backgroundSize: "72px 72px",
        color: "#ededef",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 10, background: "#c6ff3d" }} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 52,
              height: 52,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#c6ff3d",
              color: "#0b0d04",
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            IS
          </div>
          <div style={{ fontSize: 20, letterSpacing: 4, color: "#9a9ca4", textTransform: "uppercase" }}>
            Portfolio — Vol. 01
          </div>
        </div>
        <div style={{ fontSize: 20, letterSpacing: 4, color: "#9a9ca4", textTransform: "uppercase" }}>
          {profile.location.short}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -6, lineHeight: 0.95 }}>
          Irwanto Saputra
        </div>
        <div style={{ display: "flex", fontSize: 112, fontWeight: 700, letterSpacing: -6, lineHeight: 1.05 }}>
          <span style={{ color: "#c6ff3d" }}>Husni.</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          borderTop: "1px solid rgba(255,255,255,0.15)",
          paddingTop: 28,
          fontSize: 26,
          color: "#9a9ca4",
        }}
      >
        <div style={{ display: "flex", color: "#ededef" }}>{profile.role}</div>
        <div style={{ display: "flex" }}>Computer Engineering · Universitas Brawijaya</div>
      </div>
    </div>,
    size,
  );
}
