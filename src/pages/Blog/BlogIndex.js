/* eslint-disable prettier/prettier */
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import DefaultNavbar from "examples/Navbars/DefaultNavbar";
import DefaultFooter from "examples/Footers/DefaultFooter";
import Breadcrumb from "components/Breadcrumb";
import footerRoutes from "footer.routes";
import bgImage from "assets/images/bg-about-us.webp";
import kanopiImg from "assets/images/kanopi11.webp";
import kanopi2Img from "assets/images/kanopi12.webp";
import pagarImg from "assets/images/pagar/pagar1.webp";
import pagar4Img from "assets/images/pagar/pagar4.webp";
import tanggaImg from "assets/images/tangga/tangga1.webp";
import lasElektrodaImg from "assets/images/Las-Elektroda.webp";
import lasImg from "assets/images/las.webp";

const articles = [
  {
    slug: "harga-jasa-las-terbaru-2026",
    category: "Estimasi Biaya",
    title: "Biaya Las Besi & Harga Kanopi, Pagar per Meter 2026",
    excerpt:
      "Kisaran biaya las besi 2026: kanopi mulai Rp 280rb/m², pagar hollow Rp 250rb/m², borongan tenaga, dan kalkulator simulasi.",
    date: "18 Desember 2026",
    image: bgImage,
  },
  {
    slug: "biaya-pasang-kanopi-carport-3x5-meter",
    category: "Simulasi Carport",
    title: "Biaya Pasang Kanopi Carport 3×5 Meter (15 m²): Simulasi Lengkap",
    excerpt:
      "Rincian total anggaran carport standar 1 mobil untuk atap spandek, Alderon RS, Alderon Twinwall, dan polycarbonate.",
    date: "18 Desember 2026",
    image: kanopi2Img,
  },
  {
    slug: "panduan-memilih-atap-kanopi-alderon-spandek-polycarbonate",
    category: "Panduan Kanopi",
    title: "Atap Kanopi Alderon vs Spandek vs Polycarbonate: Mana Lebih Awet?",
    excerpt:
      "Bandingkan Alderon RS vs Twinwall, spandek pasir & polycarbonate: redam panas, suara hujan, dan rangka hollow vs baja ringan.",
    date: "18 Desember 2026",
    image: kanopiImg,
  },
  {
    slug: "panduan-memilih-pagar-besi-hollow-galvanis-minimalis",
    category: "Panduan Pagar",
    title: "Ukuran & Jenis Besi Hollow Galvanis untuk Pagar Minimalis (Tabel mm)",
    excerpt:
      "Ketahui ukuran profil 40×60 vs 20×40, besi full vs banci, cara hitung jumlah batang, dan tips cat dasar antikarat.",
    date: "18 Desember 2026",
    image: pagarImg,
  },
  {
    slug: "model-pagar-besi-minimalis-laser-cutting-woodplank",
    category: "Inspirasi Pagar",
    title: "Model Pagar Besi Minimalis 2026: Laser Cutting, Woodplank & Industrial",
    excerpt:
      "Perbandingan 4 tren pagar modern 2026: plat laser cutting CNC, kombinasi woodplank GRC, expanded metal, dan kisi hollow.",
    date: "18 Desember 2026",
    image: pagar4Img,
  },
  {
    slug: "perbedaan-stainless-201-dan-304-untuk-pagar-railing",
    category: "Panduan Stainless",
    title: "Perbedaan Stainless 201 dan 304 untuk Pagar & Railing",
    excerpt:
      "Pahami ketahanan korosi, harga, finishing mirror vs hairline, dan rekomendasi pemakaian indoor vs outdoor.",
    date: "18 Desember 2026",
    image: tanggaImg,
  },
  {
    slug: "harga-las-panggilan-per-titik-dan-perbaikan-pagar",
    category: "Las Panggilan",
    title: "Harga Las Panggilan per Titik & Biaya Perbaikan Pagar / Kanopi",
    excerpt:
      "Kisaran biaya servis engsel pagar turun, ganti roda sliding macet, dan kapan sebaiknya servis vs ganti baru.",
    date: "18 Desember 2026",
    image: lasElektrodaImg,
  },
  {
    slug: "cara-menghitung-biaya-las-dan-persiapan-survei",
    category: "Tips Survei",
    title: "Cara Hitung Biaya Las & Luas Kanopi/Pagar (m² vs Meter Lari)",
    excerpt:
      "Rumus praktis m² vs meter lari, kalkulator estimasi cepat, dan 5 checklist wajib sebelum survei bengkel las.",
    date: "18 Desember 2026",
    image: lasImg,
  },
];

function BlogIndex() {
  return (
    <>
      <Helmet>
        <title>Blog &amp; Artikel Las - Tips, Harga, dan Panduan Lengkap | Indian Jaya Las</title>
        <meta
          name="description"
          content="Blog dan artikel seputar jasa las, harga kanopi, pagar, tralis, perbandingan Alderon vs spandek, ukuran besi hollow, dan panduan survei proyek las."
        />
        <meta
          name="keywords"
          content="blog las, artikel kanopi, harga las 2026, kanopi alderon vs spandek, ukuran besi hollow pagar, panduan las"
        />
        <link rel="canonical" href="https://indianjayalas.com/blog" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Blog & Artikel Seputar Jasa Las | Indian Jaya Las"
        />
        <meta
          property="og:description"
          content="Panduan memilih atap kanopi, spesifikasi besi hollow pagar, estimasi biaya, dan tips persiapan survei bengkel las."
        />
        <meta property="og:url" content="https://indianjayalas.com/blog" />
        <meta property="og:image" content="https://indianjayalas.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Blog & Artikel Seputar Jasa Las | Indian Jaya Las" />
        <meta
          property="twitter:description"
          content="Panduan memilih material kanopi, pagar besi hollow, estimasi biaya, dan persiapan survei bengkel las."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": "https://indianjayalas.com/blog#blog",
            url: "https://indianjayalas.com/blog",
            name: "Blog & Artikel Seputar Jasa Las",
            description: "Panduan Spesifikasi Material dan Estimasi Anggaran Bengkel Las",
            inLanguage: "id-ID",
            publisher: {
              "@type": "Organization",
              name: "Indian Jaya Las",
              url: "https://indianjayalas.com",
              logo: { "@type": "ImageObject", url: "https://indianjayalas.com/logo.jpg" },
            },
            blogPost: articles.map((article) => ({
              "@type": "BlogPosting",
              headline: article.title,
              url: `https://indianjayalas.com/blog/${article.slug}`,
            })),
          })}
        </script>
      </Helmet>

      <DefaultNavbar
        brand="Indian Jaya Las"
        routes={[
          { name: "Beranda", route: "/" },
          { name: "Las Kanopi", route: "/las-kanopi" },
          { name: "Las Pagar", route: "/las-pagar" },
          { name: "Las Tralis", route: "/las-tralis" },
          { name: "Las Stainless", route: "/las-stainless" },
          { name: "Las Panggilan", route: "/las-panggilan" },
          { name: "Blog", route: "/blog" },
        ]}
        action={{
          type: "external",
          route: "https://wa.me/6281212154019",
          label: "Hubungi Kami",
          color: "primary",
        }}
        sticky
      />

      <MKBox component="main" id="main-content">
        <Breadcrumb
          items={[
            { name: "Beranda", path: "/", url: "https://indianjayalas.com/" },
            { name: "Blog & Panduan Las", path: "/blog", url: "https://indianjayalas.com/blog" },
          ]}
        />

        <MKBox
          minHeight="42vh"
          width="100%"
          sx={{
            backgroundImage: `linear-gradient(135deg, rgba(20, 21, 22, 0.84) 0%, rgba(164, 29, 57, 0.56) 100%), url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderBottom: "4px solid #A41D39",
            display: "grid",
            placeItems: "center",
            py: 6,
          }}
        >
          <Container>
            <Grid container item xs={12} lg={8} justifyContent="center" mx="auto">
              <MKTypography variant="h1" color="white" textAlign="center">
                Blog &amp; Artikel Seputar Jasa Las
              </MKTypography>
              <MKTypography
                variant="h6"
                color="white"
                textAlign="center"
                px={{ xs: 3, lg: 10 }}
                mt={2}
                opacity={0.9}
              >
                Panduan Spesifikasi Material, Perbandingan Atap, dan Estimasi Anggaran
              </MKTypography>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 3 }, mt: -6, mb: 4 }}>
          <Container maxWidth="lg" sx={{ py: 3 }}>
            <Grid container spacing={3}>
              {articles.map((article) => (
                <Grid item xs={12} md={6} key={article.slug}>
                  <MKBox
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      backgroundColor: "#ffffff",
                      border: "1px solid #D6D9DE",
                      borderRadius: "2.5px",
                      overflow: "hidden",
                      transition: "transform 220ms ease, box-shadow 220ms ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 14px 32px rgba(20, 21, 22, 0.1)",
                      },
                    }}
                  >
                    <MKBox sx={{ position: "relative", borderRight: "4px solid #A41D39" }}>
                      <MKBox
                        component="img"
                        src={article.image}
                        alt={article.title}
                        width="640"
                        height="360"
                        loading="lazy"
                        decoding="async"
                        sx={{ width: "100%", height: 220, objectFit: "cover", display: "block" }}
                      />
                    </MKBox>
                    <MKBox p={3} flexGrow={1} display="flex" flexDirection="column">
                      <MKTypography
                        sx={{
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "#A41D39",
                          mb: 1,
                        }}
                      >
                        {article.category} · {article.date}
                      </MKTypography>
                      <MKTypography
                        variant="h4"
                        mb={1.5}
                        sx={{
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontWeight: 700,
                          color: "#141516",
                        }}
                      >
                        {article.title}
                      </MKTypography>
                      <MKTypography variant="body2" color="text" mb={3} flexGrow={1}>
                        {article.excerpt}
                      </MKTypography>
                      <MKBox
                        component={Link}
                        to={`/blog/${article.slug}`}
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.75,
                          color: "#A41D39",
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontWeight: 700,
                          fontSize: "0.82rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          textDecoration: "none",
                          "&:hover": { color: "#88142C" },
                        }}
                      >
                        <span>Baca Selengkapnya</span>
                        <span aria-hidden="true">→</span>
                      </MKBox>
                    </MKBox>
                  </MKBox>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Card>

        <MKBox mt={6}>
          <DefaultFooter content={footerRoutes} />
        </MKBox>
      </MKBox>
    </>
  );
}

export default BlogIndex;
