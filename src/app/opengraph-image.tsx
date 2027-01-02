import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Rakib Hasan Shuvo — Full-Stack Developer (React, Next.js & Node.js)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const avatarData = readFile(join(process.cwd(), "public/profile.jpg"), "base64");

export default async function Image() {
  const avatarSrc = `data:image/jpeg;base64,${await avatarData}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #06040f 0%, #140a33 50%, #071929 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Left decorative accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            background: "linear-gradient(90deg, #fbbf24, #d946ef, #22d3ee)",
            display: "flex",
          }}
        />

        {/* Subtle ambient glow circles */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -60,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: "rgba(217, 70, 239, 0.22)",
            filter: "blur(90px)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -140,
            left: 40,
            width: 380,
            height: 380,
            borderRadius: 9999,
            background: "rgba(34, 211, 238, 0.18)",
            filter: "blur(90px)",
            display: "flex",
          }}
        />

        {/* Left column: copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 700,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              background: "rgba(251, 191, 36, 0.12)",
              border: "1px solid rgba(251, 191, 36, 0.4)",
              color: "#fde68a",
              fontSize: 20,
              fontWeight: 700,
              alignSelf: "flex-start",
              marginBottom: 26,
            }}
          >
            Full-Stack Developer · Bangladesh
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ color: "#ffffff" }}>Rakib Hasan</span>
            <span
              style={{
                background: "linear-gradient(90deg, #fde68a, #e879f9, #67e8f9)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Shuvo
            </span>
          </div>

          <div
            style={{
              marginTop: 22,
              fontSize: 26,
              lineHeight: 1.35,
              color: "#cbd5e1",
            }}
          >
            Full-Stack Developer building web apps, dashboards & business
            software with React, Next.js, TypeScript & Node.js.
          </div>

          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 34,
            }}
          >
            {[
              "54 GitHub Repos",
              "30 Live Apps",
              "MavroFlow · CareSync · banglacli",
            ].map((chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  padding: "10px 18px",
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.16)",
                  color: "#e2e8f0",
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                {chip}
              </div>
            ))}
          </div>
        </div>

        {/* Right column: avatar */}
        <div
          style={{
            display: "flex",
            padding: 8,
            borderRadius: 36,
            background: "linear-gradient(135deg, #f472b6, #a855f7, #22d3ee)",
            boxShadow: "0 20px 60px rgba(168, 85, 247, 0.4)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            alt="Rakib Hasan Shuvo"
            width={290}
            height={340}
            style={{
              borderRadius: 28,
              objectFit: "cover",
              objectPosition: "top",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
