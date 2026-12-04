const fs = require("fs");
const path = require("path");

const buildDir = path.join(__dirname, "../build");
const indexPath = path.join(buildDir, "index.html");

let html = fs.readFileSync(indexPath, "utf8");

const jsFiles = fs
  .readdirSync(path.join(buildDir, "static/js"))
  .filter((f) => f.endsWith(".js") && !f.endsWith(".map"));

const runtime = jsFiles.find((f) => f.startsWith("runtime."));
const main = jsFiles.find((f) => f.startsWith("main."));
const reactChunk = jsFiles
  .filter((f) => f.startsWith("react-"))
  .sort((a, b) => {
    const sizeA = fs.statSync(path.join(buildDir, "static/js", a)).size;
    const sizeB = fs.statSync(path.join(buildDir, "static/js", b)).size;
    return sizeB - sizeA;
  })[0];

const preloads = [runtime, reactChunk, main]
  .filter(Boolean)
  .filter((file) => !html.includes(`href="/static/js/${file}" as="script"`))
  .map((file) => `<link rel="preload" href="/static/js/${file}" as="script">`)
  .join("");

if (preloads) {
  html = html.replace("</head>", `${preloads}</head>`);
  fs.writeFileSync(indexPath, html);
}
console.log("✓ Injected preload tags for:", { runtime, reactChunk, main });
