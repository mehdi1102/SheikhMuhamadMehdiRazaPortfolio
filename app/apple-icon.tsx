import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #090918 0%, #302951 58%, #4b31d3 100%)",
          color: "#f5d147",
          fontSize: 72,
          fontWeight: 800,
          letterSpacing: "-0.08em",
          fontFamily: "Arial, sans-serif",
        }}
      >
        MR
      </div>
    ),
    size
  );
}