import sharp from "sharp";

const [, , imagePath, outPath] = process.argv;

const rotated = await sharp(imagePath).rotate().toBuffer();
const meta = await sharp(rotated).metadata();
const { width, height } = meta;

let lines = "";
for (let p = 0; p <= 100; p += 5) {
  const x = (p / 100) * width;
  const y = (p / 100) * height;
  const major = p % 10 === 0;
  const color = major ? "#00ff00" : "#00ff0080";
  lines += `<line x1="${x}" y1="0" x2="${x}" y2="${height}" stroke="${color}" stroke-width="${major ? 1.5 : 0.75}" />`;
  lines += `<line x1="0" y1="${y}" x2="${width}" y2="${y}" stroke="${color}" stroke-width="${major ? 1.5 : 0.75}" />`;
  if (major) {
    lines += `<text x="${x + 3}" y="12" font-size="14" fill="#00ff00" font-weight="bold">${p}</text>`;
    lines += `<text x="2" y="${y - 3}" font-size="14" fill="#00ff00" font-weight="bold">${p}</text>`;
  }
}

const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${lines}</svg>`;

await sharp(rotated)
  .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
  .toFile(outPath);

console.log(`Wrote ${outPath} (${width}x${height})`);
