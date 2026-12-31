import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const alt = "Arifget — Find Work. Hire Talent. Grow Together.";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#101828",
          padding: "72px 84px",
          backgroundImage:
            "radial-gradient(circle at 82% 22%, rgba(49, 87, 232, 0.55) 0%, rgba(16, 24, 40, 0) 55%), radial-gradient(circle at 18% 85%, rgba(109, 140, 255, 0.25) 0%, rgba(16, 24, 40, 0) 48%)",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              backgroundColor: "#3157E8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
              color: "#FFFFFF",
              border: "1.5px solid rgba(109, 140, 255, 0.55)",
            }}
          >
            A
          </div>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "0.14em",
            }}
          >
            ARIF
            <span style={{ color: "#6D8CFF" }}>GET</span>
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "880px",
          }}
        >
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Find Work. Hire Talent.</span>
            <span style={{ color: "#6D8CFF" }}>Grow Together.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "rgba(255, 255, 255, 0.78)",
              lineHeight: 1.45,
            }}
          >
            Connecting talented professionals and ambitious businesses in one
            modern freelancing marketplace.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "rgba(255, 255, 255, 0.65)",
          }}
        >
          <span>One platform. Endless possibilities.</span>
          <span>arifget.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
