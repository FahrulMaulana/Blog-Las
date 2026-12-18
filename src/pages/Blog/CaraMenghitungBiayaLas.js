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
import CostCalculator from "components/CostCalculator";
import footerRoutes from "footer.routes";
import { trackWhatsAppClick } from "utils/analytics";
import heroImg from "assets/images/las.webp";

const faqs = [
  {
    q: "Bagaimana rumus menghitung luas kanopi per m²?",
    a: "Luas kanopi dihitung dari panjang dikali lebar (P × L). Contohnya carport 3 meter × 5 meter memiliki luas 15 m². Total perkiraan biaya adalah luas dikali tarif per m² sesuai spesifikasi rangka dan atap.",
  },
  {
    q: "Apa bedanya hitungan meter lari (m¹) dan meter persegi (m²) pada pagar?",
    a: "Meter persegi (m²) menghitung panjang × tinggi bidang pagar. Sedangkan meter lari (m¹) hanya menghitung panjang horizontal dengan asumsi tinggi standar tertentu (misalnya tinggi 1 meter untuk railing tangga).",
  },
  {
    q: "Apakah perlu membongkar kanopi atau pagar lama sebelum survei?",
    a: "Tidak perlu. Biarkan kondisi eksisting tetap terpasang saat survei agar tim bengkel las dapat menilai dudukan lama, kebutuhan pembongkaran, serta jalur pemasangan baru dengan akurat.",
  },
  {
    q: "Data apa saja yang sebaiknya dikirim ke WhatsApp sebelum survei?",
    a: "Kirim foto area saat ini, perkiraan ukuran (panjang × lebar atau tinggi), contoh model yang disukai, serta pin lokasi atau alamat lengkap agar jadwal survei bisa segera disepakati.",
  },
];

function CaraMenghitungBiayaLas() {
  const canonical =
    "https://indianjayalas.com/blog/cara-menghitung-biaya-las-dan-persiapan-survei";

  const handleWhatsApp = () => {
    trackWhatsAppClick("blog_cara_hitung");
    window.open(
      "https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20kirim%20ukuran%20awal%20dan%20jadwalkan%20survei%20jasa%20las",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Cara Hitung Biaya Las &amp; Luas Kanopi/Pagar (m² vs Meter Lari)</title>
        <meta
          name="description"
          content="Rumus praktis menghitung luas kanopi (P×L), pagar besi (m² vs m¹), contoh estimasi carport 3×5 m, dan 5 checklist wajib sebelum survei bengkel las."
        />
        <meta
          name="keywords"
          content="cara hitung luas kanopi, beda meter lari dan meter persegi, hitung biaya pagar besi, checklist survei bengkel las, estimasi jasa las"
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Cara Menghitung Luas Kanopi & Pagar serta Checklist Survei Las"
        />
        <meta
          property="og:description"
          content="Simulasi perhitungan m² dan meter lari untuk kanopi, pagar, dan railing beserta data yang perlu disiapkan sebelum survei."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://indianjayalas.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:title"
          content="Cara Menghitung Luas Kanopi & Pagar serta Checklist Survei Las"
        />
        <meta
          property="twitter:description"
          content="Cara menghitung luas m² kanopi dan pagar serta daftar persiapan sebelum menjadwalkan survei."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/og-image.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: "Cara Menghitung Luas Kanopi & Pagar serta Checklist Survei Las",
            description:
              "Panduan praktis menghitung luas kanopi, pagar, dan railing dalam m² maupun meter lari beserta checklist sebelum survei bengkel las.",
            image: "https://indianjayalas.com/og-image.jpg",
            inLanguage: "id-ID",
            mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
            author: { "@type": "Organization", name: "Indian Jaya Las", url: "https://indianjayalas.com" },
            datePublished: "2026-12-04",
            dateModified: "2026-12-04",
            publisher: {
              "@type": "Organization",
              name: "Indian Jaya Las",
              url: "https://indianjayalas.com",
              logo: { "@type": "ImageObject", url: "https://indianjayalas.com/logo.jpg" },
            },
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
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
            { name: "Cara Hitung & Survei Las", path: "/blog/cara-menghitung-biaya-las-dan-persiapan-survei", url: canonical },
          ]}
        />

        <MKBox
          minHeight="42vh"
          width="100%"
          sx={{
            backgroundImage: `linear-gradient(135deg, rgba(20, 21, 22, 0.86) 0%, rgba(164, 29, 57, 0.56) 100%), url(${heroImg})`,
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
                  Cara Menghitung Luas Kanopi &amp; Pagar serta Checklist Survei
                </MKTypography>
                <MKTypography variant="body1" color="white" opacity={0.9}>
                  Pahami cara membaca satuan penawaran bengkel las agar perbandingan harga antar
                  spesifikasi lebih akurat dan transparan.
                </MKTypography>
              </Grid>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 4 }, mt: -5, mb: 4 }}>
          <Container maxWidth="md">
            <MKBox py={3}>
              <MKTypography variant="h2" mb={2}>
                Simulasi Menghitung Ukuran Proyek Las
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={3}>
                Sebelum meminta penawaran harga ke bengkel las, memiliki perkiraan ukuran awal akan
                sangat membantu Anda memperkirakan anggaran secara realistis:
              </MKTypography>

              <Grid container spacing={2.5} mb={4}>
                <Grid item xs={12} md={6}>
                  <MKBox
                    p={3}
                    sx={{
                      height: "100%",
                      backgroundColor: "#F7F8F9",
                      borderTop: "3px solid #A41D39",
                      borderRadius: "2.5px",
                    }}
                  >
                    <MKTypography variant="h5" mb={1} sx={{ color: "#141516" }}>
                      1. Hitungan Kanopi (m²)
                    </MKTypography>
                    <MKTypography variant="body2" color="text" mb={1}>
                      <strong>Rumus:</strong> Panjang × Lebar
                    </MKTypography>
                    <MKTypography variant="body2" color="text">
                      Contoh carport ukuran 3 m × 5 m = <strong>15 m²</strong>. Jika estimasi
                      kanopi hollow + spandek Rp 350.000/m², maka kisaran awal adalah sekitar Rp
                      5.250.000 (sebelum komponen tambahan seperti talang air atau bongkar lama).
                    </MKTypography>
                  </MKBox>
                </Grid>

                <Grid item xs={12} md={6}>
                  <MKBox
                    p={3}
                    sx={{
                      height: "100%",
                      backgroundColor: "#F7F8F9",
                      borderTop: "3px solid #141516",
                      borderRadius: "2.5px",
                    }}
                  >
                    <MKTypography variant="h5" mb={1} sx={{ color: "#141516" }}>
                      2. Hitungan Pagar &amp; Railing (m² / m¹)
                    </MKTypography>
                    <MKTypography variant="body2" color="text" mb={1}>
                      <strong>Pagar (m²):</strong> Panjang bukaan × Tinggi pagar
                    </MKTypography>
                    <MKTypography variant="body2" color="text">
                      Contoh pagar panjang 4 m × tinggi 1,5 m = <strong>6 m²</strong>. Sementara
                      railing tangga atau balkon umumnya menggunakan <strong>meter lari (m¹)</strong>{" "}
                      mengikuti panjang pegangan dengan tinggi standar ±90–100 cm.
                    </MKTypography>
                  </MKBox>
                </Grid>
              </Grid>

              <CostCalculator defaultCategory="kanopi" source="blog_cara_hitung" />

              <MKTypography variant="h3" mt={4} mb={2}>
                Checklist 5 Data Sebelum Menghubungi Bengkel Las
              </MKTypography>
              <MKBox component="ol" sx={{ pl: 3, mb: 4 }}>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Foto lokasi eksisting:</strong> Ambil foto tampak depan dan area tumpuan
                    dinding atau kolom.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Ukuran kasar (P × L atau P × T):</strong> Tidak harus presisi milimeter
                    karena ukuran final tetap diverifikasi saat survei.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Referensi model &amp; warna cat:</strong> Misalnya minimalis garis
                    vertikal, hitam doff, atau kombinasi woodplank.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Info akses &amp; aturan lingkungan:</strong> Jika berada di cluster
                    perumahan (seperti BSD, Cinere, atau Jakarta Selatan), informasikan jam kerja
                    proyek serta izin masuk kendaraan.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Kebutuhan pekerjaan tambahan:</strong> Sebutkan jika perlu pembongkaran
                    kanopi/pagar lama atau perbaikan engsel.
                  </MKTypography>
                </li>
              </MKBox>

              <MKTypography variant="h3" mt={4} mb={2}>
                Pertanyaan Umum Seputar Perhitungan &amp; Survei
              </MKTypography>
              <MKBox display="flex" flexDirection="column" gap={2} mb={4}>
                {faqs.map((item) => (
                  <MKBox
                    key={item.q}
                    p={2.5}
                    sx={{
                      backgroundColor: "#F7F8F9",
                      borderLeft: "3px solid #A41D39",
                      borderRadius: "2.5px",
                    }}
                  >
                    <MKTypography variant="h6" mb={0.75} sx={{ color: "#141516" }}>
                      {item.q}
                    </MKTypography>
                    <MKTypography variant="body2" color="text">
                      {item.a}
                    </MKTypography>
                  </MKBox>
                ))}
              </MKBox>

              <MKBox bgColor="dark" borderRadius="md" p={4} textAlign="center" mb={4}>
                <MKTypography variant="h4" color="white" mb={1.5}>
                  Sudah Punya Perkiraan Ukuran?
                </MKTypography>
                <MKTypography variant="body2" color="white" opacity={0.85} mb={3}>
                  Kirimkan ukuran awal dan foto lokasi ke WhatsApp Indian Jaya Las untuk
                  mendapatkan kisaran biaya serta jadwal survei.
                </MKTypography>
                <MKButton color="primary" size="large" onClick={handleWhatsApp}>
                  Kirim Ukuran via WhatsApp
                </MKButton>
              </MKBox>

              <MKTypography variant="h5" mb={1.5}>
                Baca Juga &amp; Layanan Terkait
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3 }}>
                <li>
                  <Link to="/blog/harga-jasa-las-terbaru-2026">
                    Estimasi Biaya Jasa Las: Satuan dan Spesifikasi
                  </Link>
                </li>
                <li>
                  <Link to="/blog/panduan-memilih-atap-kanopi-alderon-spandek-polycarbonate">
                    Panduan Memilih Atap Kanopi: Alderon, Spandek, atau Polycarbonate?
                  </Link>
                </li>
                <li>
                  <Link to="/blog/panduan-memilih-pagar-besi-hollow-galvanis-minimalis">
                    Panduan Memilih Pagar Besi Hollow Minimalis
                  </Link>
                </li>
                <li>
                  <Link to="/las-kanopi">Las Kanopi</Link> · <Link to="/las-pagar">Las Pagar</Link>{" "}
                  · <Link to="/las-tralis">Las Tralis</Link> ·{" "}
                  <Link to="/las-panggilan">Las Panggilan</Link>
                </li>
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

export default CaraMenghitungBiayaLas;
