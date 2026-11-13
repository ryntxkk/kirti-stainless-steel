import sharp from "sharp";
import { mkdir, readFile, writeFile } from "node:fs/promises";
await mkdir("public/icons", { recursive: true });
const svg = await readFile("public/icon.svg");
for (const size of [192, 512])
  await sharp(svg)
    .resize(size, size)
    .png()
    .toFile("public/icons/icon-" + size + ".png");
const padded = await sharp(svg).resize(330, 330).png().toBuffer();
await sharp({
  create: { width: 512, height: 512, channels: 4, background: "#20312c" },
})
  .composite([{ input: padded, gravity: "center" }])
  .png()
  .toFile("public/icons/maskable-512.png");
const png = await sharp(svg).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 32;
header[7] = 32;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
await writeFile("public/favicon.ico", Buffer.concat([header, png]));
console.log("App icons and favicon generated.");
