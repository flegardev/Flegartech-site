import { mkdir } from "node:fs/promises";
import sharp from "sharp";

// Preserve the proportions and edge antialiasing of the F in the original banner.
const source = "public/brand/tini-flegar-banner-light.png";
const crop = { left: 518, top: 144, width: 170, height: 225 };
const { data } = await sharp(source).extract(crop).greyscale().raw().toBuffer({ resolveWithObject: true });
const edges = Buffer.alloc(data.length);
for (let index = 0; index < data.length; index += 1) {
  edges[index] = Math.round(Math.max(0, Math.min(1, (247 - data[index]) / 237)) * 255);
}

function mark(hex) {
  const rgb = Buffer.from(hex, "hex");
  const rgba = Buffer.alloc(edges.length * 4);
  for (let index = 0; index < edges.length; index += 1) {
    rgb.copy(rgba, index * 4);
    rgba[index * 4 + 3] = edges[index];
  }
  return sharp(rgba, { raw: { width: crop.width, height: crop.height, channels: 4 } });
}

async function icon(size, width, path) {
  const symbol = await mark("f2f1ee").resize({ width }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 3, background: "#0a0a0a" } })
    .composite([{ input: symbol, gravity: "centre" }]).png().toFile(path);
}

await mkdir("public/brand", { recursive: true });
await Promise.all([
  mark("0a0a0a").png().toFile("public/brand/monogram-obsidian.png"),
  mark("f2f1ee").png().toFile("public/brand/monogram-ivory.png"),
  icon(64, 34, "public/favicon.png"),
  icon(64, 34, "src/app/icon.png"),
  icon(180, 86, "src/app/apple-icon.png"),
  icon(192, 92, "public/icon-192.png"),
  icon(512, 252, "public/icon-512.png"),
  icon(512, 202, "public/icon-maskable-512.png"),
]);
