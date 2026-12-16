import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const output = path.join(publicDir, "generated-media");
const sizes = [96, 192, 400, 640, 960, 1280, 1600, 1920, 2400];
const manifest = {};

await mkdir(output, { recursive: true });
const cached = new Set(await readdir(output));

// Content-based names reuse identical photos and invalidate changed files.
async function variants(file) {
  const input = await readFile(file);
  const hash = createHash("sha256").update(input).digest("hex").slice(0, 16);
  const { autoOrient, pages } = await sharp(input).metadata();
  if (pages > 1) return {}; // Preserve animated originals.
  const max = Math.min(sizes.at(-1), autoOrient.width);
  const widths = [...sizes.filter((width) => width < max), max];

  for (const width of widths) {
    const name = `${hash}-${width}.webp`;
    if (cached.has(name)) continue;
    await sharp(input)
      .autoOrient()
      .resize({ width })
      .webp({ quality: 82 })
      .toFile(path.join(output, name));
    cached.add(name);
  }
  return { hash, widths };
}

// Include unprocessed files too so missing local slots render without a 404.
const files = await readdir(publicDir, { recursive: true, withFileTypes: true });
for (const file of files) {
  if (!file.isFile()) continue;
  const fullPath = path.join(file.parentPath ?? file.path, file.name);
  const url = "/" + path.relative(publicDir, fullPath).split(path.sep).join("/");
  if (url.startsWith("/generated-media/")) continue;
  if (!/\.(avif|jpe?g|png|webp|svg|gif|ico|mp4|webm|mov)$/i.test(url)) continue;
  if (!/^\/images\/.*\.(jpe?g|png|webp|avif)$/i.test(url)) {
    manifest[url] = {};
    continue;
  }
  try {
    manifest[url] = await variants(fullPath);
  } catch (error) {
    if (error.code) throw error;
    process.emitWarning(`Using a placeholder for ${url}. ${error.message}`);
  }
}

await writeFile(
  new URL("../src/data/media.generated.json", import.meta.url),
  JSON.stringify(manifest, null, 2) + "\n",
);
