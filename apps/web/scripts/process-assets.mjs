import { readdir, stat, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const assetRoot = path.resolve("public", "assets");
const manifestPath = path.join(assetRoot, "manifest.json");
const supportedExtensions = new Set([".jpg", ".jpeg", ".png"]);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolutePath));
    else if (supportedExtensions.has(path.extname(entry.name).toLowerCase())) files.push(absolutePath);
  }

  return files;
}

try {
  await stat(assetRoot);
} catch {
  await mkdir(assetRoot, { recursive: true });
  await writeFile(manifestPath, JSON.stringify({ generatedAt: new Date().toISOString(), assets: [] }, null, 2));
  console.log("No source assets found; created an empty manifest.");
  process.exit(0);
}

const sourceFiles = await walk(assetRoot);
const assets = [];

for (const sourcePath of sourceFiles) {
  const relativePath = path.relative(assetRoot, sourcePath).replaceAll(path.sep, "/");
  const directory = path.dirname(sourcePath);
  const basename = path.basename(sourcePath, path.extname(sourcePath));

  const metadata = await sharp(sourcePath).metadata();
  const webpPath = path.join(directory, `${basename}.webp`);
  const avifPath = path.join(directory, `${basename}.avif`);

  await sharp(sourcePath).webp({ quality: 82 }).toFile(webpPath);
  await sharp(sourcePath).avif({ quality: 55 }).toFile(avifPath);

  assets.push({
    source: relativePath,
    webp: path.relative(assetRoot, webpPath).replaceAll(path.sep, "/"),
    avif: path.relative(assetRoot, avifPath).replaceAll(path.sep, "/"),
    width: metadata.width,
    height: metadata.height,
  });
}

await writeFile(manifestPath, JSON.stringify({ generatedAt: new Date().toISOString(), assets }, null, 2));
console.log(`Processed ${assets.length} source asset(s).`);
