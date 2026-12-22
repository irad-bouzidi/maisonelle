import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const THEMES = {
  maisonelle: { bg: "#FBF8F4", surface: "#F3EDE6", ink: "#3A2E2B", accent: "#B08D6E" },
  beauty: { bg: "#FAF7F2", surface: "#F1E9DF", ink: "#8F5659", accent: "#D9C3B0" },
  moments: { bg: "#FBF6F3", surface: "#F6E4E4", ink: "#984C53", accent: "#B8975A" },
} as const;

/** Branded Open Graph card, themed per section. */
export function renderOgImage({
  theme,
  eyebrow,
  title,
  subtitle,
}: {
  theme: keyof typeof THEMES;
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  const c = THEMES[theme];
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: c.bg,
        padding: 72,
        fontFamily: "Georgia, serif",
        color: "#2B2321",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 999,
            border: `2px solid ${c.ink}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: c.ink,
            fontSize: 34,
          }}
        >
          M
        </div>
        <div style={{ fontSize: 30, letterSpacing: 10, color: c.ink }}>MAISONELLE</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{ fontSize: 24, letterSpacing: 6, color: c.accent, textTransform: "uppercase" }}
        >
          {eyebrow}
        </div>
        <div style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 980 }}>{title}</div>
        <div style={{ fontSize: 30, color: "#6B5E58", maxWidth: 900 }}>{subtitle}</div>
      </div>
      <div style={{ display: "flex", height: 10, background: c.surface, borderRadius: 999 }}>
        <div style={{ width: 240, background: c.ink, borderRadius: 999 }} />
      </div>
    </div>,
    ogSize,
  );
}
