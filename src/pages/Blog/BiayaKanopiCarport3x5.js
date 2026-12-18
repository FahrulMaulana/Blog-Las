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
import FaqSection from "components/FaqSection";
import footerRoutes from "footer.routes";
import { trackWhatsAppClick } from "utils/analytics";
import heroImg from "assets/images/kanopi12.webp";

const faqs = [
  {
    q: "Berapa total biaya pasang kanopi carport ukuran 3×5 meter (15 m²)?",
    a: "Untuk luas 15 m², kisaran awal mulai Rp 4,2 juta–Rp 5,7 juta untuk hollow + spandek, Rp 6 juta–Rp 7,8 juta untuk Alderon RS, dan Rp 7,2 juta–Rp 10,2 juta untuk hollow galvanis + Alderon Twinwall (2 lapis berongga). Biaya akhir dikonfirmasi setelah survei.",
  },
  {
    q: "Apakah carport ukuran 3×5 meter butuh berapa tiang penyangga?",
    a: "Umumnya memakai 2 tiang depan (sisi jalan) dan sisi belakang menempel ke dinding rumah memakai dinabolt/plat angkur. Jika dinding tidak kuat atau posisi bebas, diperlukan 4 tiang atau tiang double box agar tidak melendut.",
  },
  {
    q: "Apakah biaya per m² sudah termasuk talang air dan pengecatan rangka?",
    a: "Cat dasar antikarat dan cat finish standar biasanya termasuk dalam penawaran borongan, sedangkan talang air PVC/galvalum, pipa buangan, dan pembongkaran kanopi lama perlu dikonfirmasi secara terpisah pada rincian penawaran.",
  },
];

function BiayaKanopiCarport3x5() {
  const canonical = "https://indianjayalas.com/blog/biaya-pasang-kanopi-carport-3x5-meter";

  const handleWhatsApp = () => {
    trackWhatsAppClick("blog_carport_3x5");
    window.open(
      "https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20biaya%20pasang%20kanopi%20carport%203x5%20meter",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Biaya Pasang Kanopi Carport 3×5 Meter (15 m²): Simulasi Lengkap 2026</title>
        <meta
          name="description"
          content="Rincian simulasi biaya pasang kanopi carport 3x5 meter (15 m²) untuk atap spandek, Alderon RS, Alderon Twinwall & polycarbonate plus kalkulator otomatis."
        />
        <meta
          name="keywords"
          content="biaya pasang kanopi 3x5 meter, harga kanopi carport 15 m2, simulasi biaya kanopi alderon, biaya kanopi baja ringan 3x5, kanopi carport depok"
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Biaya Pasang Kanopi Carport 3×5 Meter (15 m²): Simulasi 2026" />
        <meta
          property="og:description"
          content="Hitung estimasi anggaran kanopi carport 3x5 meter untuk spandek, galvalum, Alderon RS, Alderon Twinwall, dan polycarbonate."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://indianjayalas.com/kanopi-preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Biaya Pasang Kanopi Carport 3×5 Meter (15 m²)" />
        <meta
          property="twitter:description"
          content="Simulasi biaya pasang kanopi carport 3x5 m (15 m²) lengkap dengan perbandingan rangka & atap."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/kanopi-preview.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: "Biaya Pasang Kanopi Carport 3×5 Meter (15 m²): Simulasi Lengkap 2026",
            description:
              "Rincian simulasi biaya pasang kanopi carport 3x5 meter (15 m²) untuk atap spandek, Alderon RS, Alderon Twinwall & polycarbonate.",
            image: "https://indianjayalas.com/kanopi-preview.jpg",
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
            { name: "Biaya Kanopi 3×5 m", path: "/blog/biaya-pasang-kanopi-carport-3x5-meter", url: canonical },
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
                  Biaya Pasang Kanopi Carport 3×5 Meter (15 m²)
                </MKTypography>
                <MKTypography variant="body1" color="white" opacity={0.9}>
                  Simulasi anggaran realistis untuk ukuran carport 1 mobil paling umum di perumahan
                  Depok, Pamulang, BSD, dan Tangerang Selatan.
                </MKTypography>
              </Grid>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 4 }, mt: -5, mb: 4 }}>
          <Container maxWidth="md">
            <MKBox py={3}>
              <MKTypography variant="h2" mb={2}>
                Tabel Simulasi Anggaran Kanopi Carport 3×5 Meter (15 m²)
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={3}>
                Ukuran <strong>3 meter × 5 meter (luas 15 m²)</strong> merupakan dimensi standar
                carport 1 mobil MPV/SUV pada rumah tipe 45 hingga 90 di Depok dan Tangsel. Berikut
                perkiraan total biaya terpasang berdasarkan kombinasi rangka dan atap:
              </MKTypography>

              <MKBox sx={{ overflowX: "auto", mb: 3 }}>
                <MKBox
                  component="table"
                  width="100%"
                  sx={{
                    borderCollapse: "collapse",
                    border: "1px solid #D6D9DE",
                    "& th, & td": { border: "1px solid #D6D9DE", p: 1.5, textAlign: "left", fontSize: "0.92rem" },
                    "& th": { backgroundColor: "#F7F8F9", fontWeight: 700, color: "#141516" },
                  }}
                >
                  <thead>
                    <tr>
                      <th>Kombinasi Rangka &amp; Atap</th>
                      <th>Kisaran / m²</th>
                      <th>Estimasi Total 15 m²</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Besi Hollow + Spandek / Spandek Pasir</strong></td>
                      <td>Rp 280rb – Rp 380rb</td>
                      <td><strong>Rp 4.200.000 – Rp 5.700.000</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Baja Ringan + Galvalum</strong></td>
                      <td>Rp 300rb – Rp 400rb</td>
                      <td><strong>Rp 4.500.000 – Rp 6.000.000</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Baja Ringan / Hollow + Alderon RS (1 Lapis)</strong></td>
                      <td>Rp 400rb – Rp 520rb</td>
                      <td><strong>Rp 6.000.000 – Rp 7.800.000</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Besi Hollow Galvanis + Alderon Twinwall (2 Lapis)</strong></td>
                      <td>Rp 480rb – Rp 680rb</td>
                      <td><strong>Rp 7.200.000 – Rp 10.200.000</strong></td>
                    </tr>
                    <tr>
                      <td><strong>Besi Hollow + Polycarbonate / Solarflat</strong></td>
                      <td>Rp 450rb – Rp 600rb</td>
                      <td><strong>Rp 6.750.000 – Rp 9.000.000</strong></td>
                    </tr>
                  </tbody>
                </MKBox>
              </MKBox>

              <MKTypography variant="h2" mt={4} mb={2}>
                Hitung Jika Ukuran Carport Anda Berbeda (mis. 4×5 m atau 4×6 m)
              </MKTypography>
              <CostCalculator defaultCategory="kanopi" source="blog_carport_3x5" />

              <MKTypography variant="h2" mt={4} mb={2}>
                Komponen Tambahan yang Perlu Diperhitungkan
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3, mb: 3 }}>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Talang air &amp; pipa pembuangan:</strong> Penting jika sisi depan atau
                    samping carport berbatasan langsung dengan rumah tetangga.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Rangka double (box) / bentang tanpa tiang tengah:</strong> Untuk lebar
                    di atas 4,5 meter (2 mobil), biasanya diperlukan balok rangka hollow lebih tebal
                    atau sistem kremona agar tidak melendut.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Pembongkaran kanopi lama:</strong> Informasikan bila ada kanopi lama
                    yang perlu dibongkar sebelum pemasangan baru.
                  </MKTypography>
                </li>
              </MKBox>

              <FaqSection title="Pertanyaan Umum Kanopi Carport 3×5 Meter" items={faqs} />

              <MKBox bgColor="dark" borderRadius="md" p={4} textAlign="center" mb={4}>
                <MKTypography variant="h4" color="white" mb={1.5}>
                  Mau Cek Ukuran Carport Anda Langsung?
                </MKTypography>
                <MKTypography variant="body2" color="white" opacity={0.85} mb={3}>
                  Kirim foto area carport dan perkiraan panjang × lebar ke WhatsApp untuk jadwal
                  survei pengukuran dari workshop Pondok Petir, Depok.
                </MKTypography>
                <MKButton color="primary" size="large" onClick={handleWhatsApp}>
                  Konsultasi Carport via WhatsApp
                </MKButton>
              </MKBox>

              <MKTypography variant="h5" mb={1.5}>
                Artikel &amp; Layanan Terkait
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3 }}>
                <li><Link to="/las-kanopi">Layanan Jasa Pasang &amp; Las Kanopi Depok &amp; Tangsel</Link></li>
                <li><Link to="/blog/panduan-memilih-atap-kanopi-alderon-spandek-polycarbonate">Perbandingan Atap Alderon vs Spandek vs Polycarbonate</Link></li>
                <li><Link to="/blog/harga-jasa-las-terbaru-2026">Daftar Biaya Las Besi per Meter 2026</Link></li>
                <li><Link to="/jasa-las-depok">Bengkel Las Depok</Link> · <Link to="/jasa-las-pamulang">Pamulang</Link> · <Link to="/jasa-las-bsd">BSD</Link></li>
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

export default BiayaKanopiCarport3x5;
