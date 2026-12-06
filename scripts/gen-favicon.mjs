import sharp from "sharp";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const SIZE = 64;
const BEIGE = { r: 241, g: 233, b: 223, alpha: 1 }; // #F1E9DF

const bg = await sharp({
  create: { width: SIZE, height: SIZE, channels: 4, background: BEIGE },
}).png().toBuffer();

await sharp(bg)
  .composite([{
    input: await sharp(join(root, "public/logo-mark.png"))
      .resize(SIZE - 12, SIZE - 12, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .toBuffer(),
    gravity: "center",
  }])
  .png()
  .toFile(join(root, "public/favicon.png"));

console.log("favicon.png generated");
