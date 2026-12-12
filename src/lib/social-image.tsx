import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { copy } from "@/data/copy";
import type { Locale } from "@/data/locales";

export const socialSize = { width: 1200, height: 630 };

export async function makeSocialImage(locale: Locale) {
  const logo = await readFile(join(process.cwd(), "public/brand/monogram-ivory.png"));
  const text = copy[locale];
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#0A0A0A", color: "#F2F1EE", padding: "72px 88px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between", paddingRight: 56 }}>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, textTransform: "uppercase" }}>FlegarDev</div>
        <div style={{ display: "flex", fontSize: 70, lineHeight: 1.03, letterSpacing: -2 }}>{text.intro}</div>
        <div style={{ display: "flex", fontSize: 24, color: "#C9C6C1" }}>Tini Flegar · {text.location}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 270, borderLeft: "1px solid #676561", paddingLeft: 52 }}>
        {/* ImageResponse renders this embedded image directly. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo.toString("base64")}`} width={165} height={218} alt="" />
      </div>
    </div>,
    socialSize,
  );
}
