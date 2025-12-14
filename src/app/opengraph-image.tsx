import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Nicolas Dias - Desenvolvedor Fullstack";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle at 25% 25%, #7c3aed20 0%, transparent 50%), radial-gradient(circle at 75% 75%, #22c55e10 0%, transparent 50%)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #7c3aed 0%, #22c55e 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: "bold",
                color: "white",
              }}
            >
              N
            </div>
            <span
              style={{
                fontSize: "32px",
                fontWeight: "600",
                color: "#fafafa",
              }}
            >
              nicolas.dev
            </span>
          </div>

          <h1
            style={{
              fontSize: "72px",
              fontWeight: "bold",
              color: "#fafafa",
              textAlign: "center",
              margin: "0",
              lineHeight: "1.1",
            }}
          >
            Desenvolvedor
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #7c3aed 0%, #22c55e 100%)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Fullstack
            </span>
          </h1>

          <p
            style={{
              fontSize: "24px",
              color: "#a1a1aa",
              textAlign: "center",
              maxWidth: "600px",
              margin: "0",
              marginTop: "10px",
            }}
          >
            Transformando ideias em experiências digitais elegantes
          </p>

          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "30px",
            }}
          >
            {["Next.js", "TypeScript", "React", "Node.js"].map((tech) => (
              <span
                key={tech}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#27272a",
                  borderRadius: "8px",
                  color: "#a1a1aa",
                  fontSize: "16px",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
