const fs = require("fs");
const path = require("path");

const baseUrl = "https://indianjayalas.com";
// No verified per-page modification dates are maintained. Omit lastmod rather
// than advertising the build date as a content update to crawlers.

const pages = [
  { url: "/", priority: "1.0", changefreq: "weekly" },
  { url: "/las-kanopi", priority: "0.9", changefreq: "monthly" },
  { url: "/las-pagar", priority: "0.9", changefreq: "monthly" },
  { url: "/las-tralis", priority: "0.9", changefreq: "monthly" },
  { url: "/las-stainless", priority: "0.9", changefreq: "monthly" },
  { url: "/las-panggilan", priority: "0.9", changefreq: "monthly" },
  { url: "/las-railing-tangga", priority: "0.9", changefreq: "monthly" },
  { url: "/kusen-aluminium", priority: "0.9", changefreq: "monthly" },
  { url: "/blog", priority: "0.7", changefreq: "weekly" },
  { url: "/blog/harga-jasa-las-terbaru-2026", priority: "0.8", changefreq: "monthly" },
  { url: "/blog/panduan-memilih-atap-kanopi-alderon-spandek-polycarbonate", priority: "0.8", changefreq: "monthly" },
  { url: "/blog/panduan-memilih-pagar-besi-hollow-galvanis-minimalis", priority: "0.8", changefreq: "monthly" },
  { url: "/blog/cara-menghitung-biaya-las-dan-persiapan-survei", priority: "0.8", changefreq: "monthly" },
  { url: "/blog/biaya-pasang-kanopi-carport-3x5-meter", priority: "0.8", changefreq: "monthly" },
  { url: "/blog/model-pagar-besi-minimalis-laser-cutting-woodplank", priority: "0.8", changefreq: "monthly" },
  { url: "/blog/perbedaan-stainless-201-dan-304-untuk-pagar-railing", priority: "0.8", changefreq: "monthly" },
  { url: "/blog/harga-las-panggilan-per-titik-dan-perbaikan-pagar", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-depok", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-pamulang", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-bsd", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-ciputat", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-jakarta-selatan", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-bogor", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-bekasi", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-tangerang", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-sawangan", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-parung", priority: "0.8", changefreq: "monthly" },
  { url: "/jasa-las-cinere", priority: "0.8", changefreq: "monthly" },
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${pages
  .map(
    (page) => `    <url>
        <loc>${baseUrl}${page.url}</loc>
        <changefreq>${page.changefreq}</changefreq>
        <priority>${page.priority}</priority>
    </url>`
  )
  .join("\n")}
</urlset>`;

const buildPath = path.join(__dirname, "..", "build", "sitemap.xml");
const publicPath = path.join(__dirname, "..", "public", "sitemap.xml");

// Write to build folder
fs.writeFileSync(buildPath, sitemap);
console.log("✓ Sitemap generated at", buildPath);

// Also update public folder
fs.writeFileSync(publicPath, sitemap);
console.log("✓ Sitemap updated at", publicPath);
