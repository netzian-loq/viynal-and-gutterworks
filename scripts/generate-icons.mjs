import sharp from "sharp";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "public/images/logo.jpg");

// Crop to just the "VINYL & GUTTERWORKS OF SHELBYVILLE" wordmark band,
// excluding the bottom strip with the outdated phone number.
const crop = { left: 0, top: 0, width: 121, height: 44 };

async function squareIcon(size, outPath) {
  const pad = Math.round(size * 0.1);
  const inner = size - pad * 2;
  const cropped = await sharp(src).extract(crop).toBuffer();
  const resized = await sharp(cropped)
    .resize(inner, inner, { fit: "contain", background: "#ffffff" })
    .toBuffer();

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: "#ffffff",
    },
  })
    .composite([{ input: resized, gravity: "center" }])
    .png()
    .toFile(outPath);
}

await squareIcon(512, path.join(root, "src/app/icon.png"));
await squareIcon(180, path.join(root, "src/app/apple-icon.png"));

console.log("Generated icon.png and apple-icon.png from logo.jpg wordmark crop");
