/* eslint-disable prettier/prettier */
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import MKButton from "components/MKButton";
import DefaultNavbar from "examples/Navbars/DefaultNavbar";
import DefaultFooter from "examples/Footers/DefaultFooter";
import Breadcrumb from "components/Breadcrumb";
import ProjectGallery from "components/ProjectGallery";
import FaqSection from "components/FaqSection";
import footerRoutes from "footer.routes";
import { trackWhatsAppClick } from "utils/analytics";
import pagar1 from "assets/images/pagar/pagar1.webp";
import pagar4 from "assets/images/pagar/pagar4.webp";
import pagar5 from "assets/images/pagar/pagar5.webp";
import pagar8 from "assets/images/pagar/pagar8.webp";

const galleryItems = [
  { src: pagar1, alt: "Model pagar besi hollow minimalis rumah modern Depok", caption: "Minimalis Garis Tegas" },
  { src: pagar4, alt: "Pagar sliding besi hollow untuk carport rumah cluster", caption: "Pagar Sliding Modern" },
  { src: pagar5, alt: "Pagar kombinasi plat dan kisi vertikal minimalis", caption: "Kombinasi Kisi & Plat" },
  { src: pagar8, alt: "Pagar besi rumah custom finishing hitam doff", caption: "Finishing Doff Elegan" },
];

const faqs = [
  {
    q: "Apakah pagar kombinasi woodplank / GRC tahan terhadap hujan dan panas?",
    a: "Ya, papan semen serat (woodplank / Conwood / GRC motif kayu) jauh lebih tahan air dan rayap dibanding kayu alami. Pastikan ketebalan papan minimal 8–9 mm, diberi cat khusus eksterior, dan terpasang rapi di atas rangka hollow galvanis.",
  },
  {
    q: "Berapa ketebalan plat untuk pagar laser cutting CNC?",
    a: "Ketebalan plat besi yang umum dipakai untuk pagar laser cutting berkisar 1,5 mm hingga 2,0 mm agar motif potongan tetap rata, tidak mudah melengkung, dan aman dibersihkan serta dicat.",
  },
  {
    q: "Mana yang lebih awet antara pagar besi hollow penuh, woodplank, dan laser cutting?",
    a: "Ketiganya awet bila rangka utamanya memakai hollow galvanis tebal (1,4–1,8 mm) dengan cat dasar antikarat. Pilihan umumnya bergantung pada selera privasi (woodplank & laser cutting lebih tertutup) dan anggaran.",
  },
];

function ModelPagarLaserCuttingWoodplank() {
  const canonical = "https://indianjayalas.com/blog/model-pagar-besi-minimalis-laser-cutting-woodplank";

  const handleWhatsApp = () => {
    trackWhatsAppClick("blog_model_pagar_2026");
    window.open(
      "https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20model%20pagar%20laser%20cutting%20atau%20kombinasi%20woodplank",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Model Pagar Besi Minimalis 2026: Laser Cutting, Woodplank &amp; Expanded Metal</title>
        <meta
          name="description"
          content="Inspirasi model pagar besi minimalis terbaru 2026: pagar laser cutting CNC, kombinasi woodplank/GRC, expanded metal industrial, beserta kisaran biaya & ketebalan."
        />
        <meta
          name="keywords"
          content="model pagar besi minimalis 2026, pagar laser cutting depok, pagar kombinasi woodplank grc, pagar expanded metal, harga pagar laser cutting per meter"
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Model Pagar Besi Minimalis 2026: Laser Cutting & Woodplank" />
        <meta
          property="og:description"
          content="Bandingkan tren model pagar modern 2026: plat laser cutting, woodplank/GRC, expanded metal, dan kisi hollow galvanis."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://indianjayalas.com/pagar-preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Model Pagar Besi Minimalis 2026: Laser Cutting & Woodplank" />
        <meta
          property="twitter:description"
          content="Panduan memilih model pagar modern 2026: laser cutting, woodplank GRC, expanded metal, dan hollow galvanis."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/pagar-preview.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: "Model Pagar Besi Minimalis 2026: Laser Cutting, Woodplank & Expanded Metal",
            description:
              "Inspirasi dan perbandingan teknis model pagar minimalis terbaru: plat laser cutting, woodplank GRC, expanded metal, dan besi hollow galvanis.",
            image: "https://indianjayalas.com/pagar-preview.jpg",
            inLanguage: "id-ID",
            mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
            author: { "@type": "Organization", name: "Indian Jaya Las", url: "https://indianjayalas.com" },
            datePublished: "2026-12-18",
            dateModified: "2026-12-18",
            publisher: {
              "@type": "Organization",
              name: "Indian Jaya Las",
              url: "https://indianjayalas.com",
              logo: { "@type": "ImageObject", url: "https://indianjayalas.com/logo.jpg" },
            },
          })}
        </script>
      </Helmet>

      <DefaultNavbar
        brand="Indian Jaya Las"
        routes={[
          { name: "Beranda", route: "/" },
          { name: "Las Kanopi", route: "/las-kanopi" },
          { name: "Las Pagar", route: "/las-pagar" },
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
            { name: "Blog", path: "/blog", url: "https://indianjayalas.com/blog" },
            { name: "Model Pagar 2026", path: "/blog/model-pagar-besi-minimalis-laser-cutting-woodplank", url: canonical },
          ]}
        />

        <MKBox
          minHeight="42vh"
          width="100%"
          sx={{
            backgroundImage: `linear-gradient(135deg, rgba(20, 21, 22, 0.86) 0%, rgba(164, 29, 57, 0.56) 100%), url(${pagar1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderBottom: "4px solid #A41D39",
            display: "grid",
            placeItems: "center",
            py: 6,
          }}
        >
          <Container maxWidth="lg">
            <Grid container justifyContent="center">
              <Grid item xs={12} lg={9} textAlign="center">
                <MKTypography variant="h1" color="white" mb={2}>
                  Model Pagar Besi Minimalis 2026: Laser Cutting, Woodplank &amp; Industrial
                </MKTypography>
                <MKTypography variant="body1" color="white" opacity={0.9}>
                  Kenali kelebihan, tingkat privasi, dan kebutuhan rangka untuk 4 model pagar rumah
                  modern paling diminati di Jabodetabek.
                </MKTypography>
              </Grid>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 4 }, mt: -5, mb: 4 }}>
          <Container maxWidth="md">
            <MKBox py={3}>
              <MKTypography variant="h2" mb={2}>
                4 Tren Model Pagar Rumah Modern Paling Diminati
              </MKTypography>

              <MKBox component="ol" sx={{ pl: 3, mb: 3 }}>
                <li>
                  <MKTypography variant="body1" color="text" mb={1.5}>
                    <strong>Pagar Plat Laser Cutting CNC:</strong> Menggunakan lembaran plat besi
                    1,5–2 mm bermotif geometris, daun tropis, atau batik modern di dalam frame hollow
                    40×60. Memberi privasi tinggi sekaligus tampilan arsitektural mewah.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1.5}>
                    <strong>Pagar Hollow Kombinasi Woodplank / GRC Motif Kayu:</strong> Menyatukan
                    kekokohan rangka besi hitam doff dengan nuansa hangat motif kayu tahan rayap.
                    Sangat serasi untuk rumah Japandi dan minimalis tropis.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1.5}>
                    <strong>Pagar Expanded Metal (Jaring Besi Industrial):</strong> Menawarkan
                    sirkulasi udara maksimal, bobot lebih ringan untuk pintu sliding lebar, dan kesan
                    modern industrial yang tegas.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1.5}>
                    <strong>Pagar Kisi Vertikal / Horizontal Rapat (Hollow 20×40):</strong> Pilihan
                    klasik-modern yang awet, mudah dirawat, dan paling ramah anggaran. Cek detail
                    spesifikasi profil di{" "}
                    <Link to="/blog/panduan-memilih-pagar-besi-hollow-galvanis-minimalis">
                      tabel ukuran besi hollow galvanis
                    </Link>
                    .
                  </MKTypography>
                </li>
              </MKBox>

              <ProjectGallery
                title="Contoh Pagar Minimalis dari Workshop Kami"
                subtitle="Klik foto untuk melihat detail kerapatan las dan finishing pagar."
                items={galleryItems}
              />

              <FaqSection title="Pertanyaan Umum Model Pagar Modern" items={faqs} />

              <MKBox bgColor="dark" borderRadius="md" p={4} textAlign="center" mb={4}>
                <MKTypography variant="h4" color="white" mb={1.5}>
                  Punya Contoh Model Pagar Sendiri?
                </MKTypography>
                <MKTypography variant="body2" color="white" opacity={0.85} mb={3}>
                  Kirim foto referensi desain dan ukuran bukaan pagar rumah Anda via WhatsApp untuk
                  diskusi ketebalan hollow, rel sliding/lipat, dan estimasi pengerjaan.
                </MKTypography>
                <MKButton color="primary" size="large" onClick={handleWhatsApp}>
                  Kirim Referensi Pagar via WhatsApp
                </MKButton>
              </MKBox>

              <MKTypography variant="h5" mb={1.5}>
                Baca Juga &amp; Layanan Terkait
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3 }}>
                <li><Link to="/las-pagar">Layanan Jasa Las Pagar Besi Minimalis</Link></li>
                <li><Link to="/blog/panduan-memilih-pagar-besi-hollow-galvanis-minimalis">Ukuran &amp; Jenis Besi Hollow Galvanis untuk Pagar</Link></li>
                <li><Link to="/blog/harga-jasa-las-terbaru-2026">Estimasi Biaya Las Besi per Meter 2026</Link></li>
                <li><Link to="/jasa-las-depok">Bengkel Las Depok</Link> · <Link to="/jasa-las-pamulang">Pamulang</Link> · <Link to="/jasa-las-jakarta-selatan">Jakarta Selatan</Link></li>
              </MKBox>
            </MKBox>
          </Container>
        </Card>

        <MKBox mt={6}>
          <DefaultFooter content={footerRoutes} />
        </MKBox>
      </MKBox>
    </>
  );
}

export default ModelPagarLaserCuttingWoodplank;
