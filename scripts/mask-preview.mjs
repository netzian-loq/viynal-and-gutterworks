import sharp from "sharp";
import path from "node:path";

// Usage: node scripts/mask-preview.mjs <imagePath> <outPath> '<jsonPolygons>' ['<jsonPolygons2>' ...]
// jsonPolygons: JSON array of [x%,y%] points, one shape. Pass multiple args for multiple shapes/colors.

const [, , imagePath, outPath, ...polygonArgs] = process.argv;
const colors = ["#ff00ff", "#00ffff", "#ffff00", "#ff6600"];

const rotated = await sharp(imagePath).rotate().toBuffer();
const meta = await sharp(rotated).metadata();
const { width, height } = meta;

const shapes = polygonArgs.map((arg, i) => {
  const points = JSON.parse(arg);
  const pixelPoints = points
    .map(([x, y]) => `${(x / 100) * width},${(y / 100) * height}`)
    .join(" ");
  const color = colors[i % colors.length];
  return `<polygon points="${pixelPoints}" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-width="3" />`;
});

const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${shapes.join("")}</svg>`;

await sharp(rotated)
  .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
  .toFile(outPath);

console.log(`Wrote ${outPath} (${width}x${height})`);
