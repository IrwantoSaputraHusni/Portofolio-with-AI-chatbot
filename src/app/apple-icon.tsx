import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#07080a",
      }}
    >
      <div
        style={{
          width: 116,
          height: 116,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#c6ff3d",
          color: "#0b0d04",
          fontSize: 54,
          fontWeight: 800,
          letterSpacing: -3,
        }}
      >
        IS
      </div>
    </div>,
    size,
  );
}
