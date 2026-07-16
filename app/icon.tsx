import { ImageResponse } from "next/og";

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
          alignItems: "center",
          justifyContent: "center",
          background: "#090918",
          color: "#f5d147",
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "-0.08em",
          border: "2px solid #b8adff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        MR
      </div>
    ),
    size
  );
}