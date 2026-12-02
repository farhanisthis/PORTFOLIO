import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const cacheDirectory = join(root, ".portfolio-export");
mkdirSync(cacheDirectory, { recursive: true });
const tempParent = realpathSync(cacheDirectory);
const stage = mkdtempSync(join(tempParent, "kashish-portfolio-"));
const destination = join(root, "out");
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = process.env.SITE_ORIGIN || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3001");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const dimensions = JSON.parse(readFileSync(join(root, "src/lib/imageDimensions.json"), "utf8"));

function keepAsset(path) {
  if (!/^\/(work|motion|image-preview)\/[\w/.-]+\.(webp|mp4)$/.test(path)
    && path !== "/kashish-resume.pdf") throw new Error(`Unexpected asset path: ${path}`);
  if (path.split("/").includes("..") || /celebrity|trevoc_hr|private/i.test(path)) {
    throw new Error(`Asset excluded from publication: ${path}`);
  }
  const file = path.slice(1);
  const target = join(stage, "public", file);
  mkdirSync(dirname(target), { recursive: true });
  cpSync(join(root, "public", file), target);
}

try {
  for (const path of ["src", "package.json", "next.config.mjs", "postcss.config.js", "tailwind.config.js", "tsconfig.json"]) {
    cpSync(join(root, path), join(stage, path), { recursive: true });
  }
  symlinkSync(join(root, "node_modules"), join(stage, "node_modules"), "junction");
  for (const [path, [width]] of Object.entries(dimensions)) {
    keepAsset(path);
    for (const size of [384, 768, 1280]) {
      if (size < width) keepAsset(`/image-preview${path.replace(".webp", `-${size}.webp`)}`);
    }
  }
  keepAsset("/motion/elevate-campaign.mp4");
  keepAsset("/motion/elevate-janmashtami.mp4");
  keepAsset("/kashish-resume.pdf");

  const next = join(root, "node_modules/next/dist/bin/next");
  const build = spawnSync(process.execPath, [next, "build", stage], {
    cwd: stage,
    env: { ...process.env, PORTFOLIO_STATIC: "1", SITE_ORIGIN: origin, NEXT_PUBLIC_BASE_PATH: basePath },
    stdio: "inherit",
  });
  if (build.error) throw build.error;
  if (build.status !== 0) throw new Error(`Static build exited with status ${build.status}`);
  const output = join(stage, "out");
  mkdirSync(join(output, "font-licenses"));
  for (const file of ["Fraunces-OFL.txt", "IBM-Plex-Sans-OFL.txt"]) {
    cpSync(join(root, "src/app/fonts", file), join(output, "font-licenses", file));
  }
  writeFileSync(join(output, ".nojekyll"), "");
  const route = `${origin}${basePath}`;
  writeFileSync(join(output, "sitemap.xml"), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...["/", "/archive/", "/work/trevoc/", "/work/kreeva/", "/work/elevate-vanya/", "/work/indus-valley/", "/work/soul/"]
      .map((path) => `  <url><loc>${route}${path}</loc></url>`),
    '</urlset>',
  ].join("\n"));
  if (existsSync(destination) && relative(realpathSync(root), realpathSync(destination)) !== "out") {
    throw new Error("Unexpected build output path");
  }
  rmSync(destination, { recursive: true, force: true });
  cpSync(output, destination, { recursive: true });
  console.log(`Static portfolio ready at ${destination}`);
} finally {
  const stageName = relative(tempParent, realpathSync(stage));
  if (/^kashish-portfolio-[a-zA-Z0-9]+$/.test(stageName)) {
    rmSync(stage, { recursive: true, force: true });
  }
}
