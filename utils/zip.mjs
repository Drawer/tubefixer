// Zips build/ for Chrome and Firefox. build/ itself keeps the Chrome manifest.
import { mkdir, readFile } from "node:fs/promises";
import AdmZip from "adm-zip";

const { version } = JSON.parse(
  await readFile("extension/manifest-chrome.json", "utf8")
);
await mkdir("zip", { recursive: true });

for (const browser of ["chrome", "firefox"]) {
  const zip = new AdmZip();
  zip.addLocalFolder("build");
  zip.deleteFile("manifest.json");
  zip.addFile(
    "manifest.json",
    await readFile(`extension/manifest-${browser}.json`)
  );
  const file = `zip/Tubefixer-v${version}-${browser}.zip`;
  zip.writeZip(file);
  console.log(`Created ${file}`);
}
