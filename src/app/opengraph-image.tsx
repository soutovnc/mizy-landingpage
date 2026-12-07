import { ImageResponse } from "next/og";
import { colors, siteConfig } from "@/lib/site";

export const alt = "mizy, agenda premium para confeitarias";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: colors.background,
          color: colors.text,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          gap: 28,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              background: colors.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 48,
              fontWeight: 800,
            }}
          >
            m
          </div>
          <div style={{ fontSize: 56, fontWeight: 800 }}>{siteConfig.name}</div>
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>
          A agenda premium da sua confeitaria.
        </div>
        <div style={{ fontSize: 32, color: colors.textSecondary }}>
          Pedidos, estoque e entregas no celular.
        </div>
      </div>
    ),
    size,
  );
}
