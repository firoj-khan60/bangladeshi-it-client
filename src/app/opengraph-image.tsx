import { ImageResponse } from "next/og";

// Default social preview image (Facebook / WhatsApp / LinkedIn / X) for every
// page that does not set its own image.
export const alt = "Bangladeshi IT - Software, Web & Digital Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #04140c 0%, #066938 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 30,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#7ee2b0",
          }}
        >
          bangladeshiit.com
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, marginTop: 24 }}>
          Bangladeshi IT
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 40,
            marginTop: 24,
            maxWidth: 950,
            lineHeight: 1.3,
            color: "#d7f5e6",
          }}
        >
          E-commerce, Web & App Development, POS / ERP Software and Digital Marketing
        </div>
      </div>
    ),
    size,
  );
}
