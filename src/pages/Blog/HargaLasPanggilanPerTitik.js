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
import FaqSection from "components/FaqSection";
import footerRoutes from "footer.routes";
import { trackWhatsAppClick } from "utils/analytics";
import heroImg from "assets/images/Las-Elektroda.webp";

const faqs = [
  {
    q: "Berapa kisaran biaya las panggilan untuk perbaikan engsel pagar patah atau turun?",
    a: "Perbaikan ringan seperti las ulang engsel pagar, ganti 1–2 roda pagar sliding, atau sambung besi tralis lepas umumnya dihitung per paket kunjungan kerja (kisaran mulai Rp 150.000–Rp 450.000 tergantung tingkat kerusakan, penggantian sparepart, dan jarak lokasi).",
  },
  {
    q: "Kenapa perbaikan las kecil sering memakai tarif paket kunjungan, bukan hanya per titik las?",
    a: "Jika hanya 2–4 titik las kecil (seperti engsel patah), hitungan per titik murni tidak menutup biaya transportasi tukang, mesin las, elektroda, gerinda, dan waktu pengerjaan. Karena itu bengkel las menetapkan tarif minimum kunjungan yang disepakati di awal.",
  },
  {
    q: "Apa yang harus difoto sebelum memanggil tukang las ke rumah?",
    a: "Ambil foto jarak dekat bagian yang rusak (misal engsel patah, roda macet, atau besi keropos) dan foto keseluruhan pagar/kanopi dari jarak agak jauh, lalu kirim beserta alamat lengkap ke WhatsApp 081212154019.",
  },
];

function HargaLasPanggilanPerTitik() {
  const canonical = "https://indianjayalas.com/blog/harga-las-panggilan-per-titik-dan-perbaikan-pagar";

  const handleWhatsApp = () => {
    trackWhatsAppClick("blog_las_panggilan_harga");
    window.open(
      "https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20tanya%20biaya%20las%20panggilan%20untuk%20perbaikan%20pagar/kanopi",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Harga Las Panggilan per Titik &amp; Biaya Servis Pagar/Kanopi 2026 | Indian Jaya</title>
        <meta
          name="description"
          content="Kisaran harga las panggilan ke rumah: biaya perbaikan engsel pagar turun, ganti roda sliding macet, sambung besi patah, dan bedanya tarif per titik vs borongan."
        />
        <meta
          name="keywords"
          content="harga las panggilan per titik, biaya servis pagar besi, ganti roda pagar sliding depok, biaya las engsel pagar, tukang las panggilan terdekat"
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Harga Las Panggilan per Titik & Biaya Servis Pagar/Kanopi 2026" />
        <meta
          property="og:description"
          content="Panduan kisaran biaya perbaikan engsel pagar, roda sliding, tralis, dan rangka kanopi langsung di rumah."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://indianjayalas.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Harga Las Panggilan per Titik & Servis Pagar 2026" />
        <meta
          property="twitter:description"
          content="Kisaran biaya las panggilan ke rumah untuk engsel pagar turun, roda sliding macet, dan perbaikan kanopi."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: "Harga Las Panggilan per Titik & Biaya Servis Pagar/Kanopi 2026",
            description:
              "Panduan kisaran harga las panggilan ke rumah untuk perbaikan engsel pagar, roda sliding, tralis, dan rangka kanopi.",
            image: "https://indianjayalas.com/og-image.jpg",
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
          { name: "Las Panggilan", route: "/las-panggilan" },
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
            { name: "Harga Las Panggilan", path: "/blog/harga-las-panggilan-per-titik-dan-perbaikan-pagar", url: canonical },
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
                  Harga Las Panggilan per Titik &amp; Biaya Perbaikan Pagar / Kanopi
                </MKTypography>
                <MKTypography variant="body1" color="white" opacity={0.9}>
                  Pahami skema biaya servis las ke rumah untuk perbaikan engsel patah, roda pagar
                  macet, besi keropos, hingga penguatan rangka kanopi.
                </MKTypography>
              </Grid>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 4 }, mt: -5, mb: 4 }}>
          <Container maxWidth="md">
            <MKBox py={3}>
              <MKTypography variant="h2" mb={2}>
                Kisaran Biaya Servis Las Panggilan di Depok &amp; Tangerang Selatan
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={3}>
                Tidak semua kerusakan pagar atau kanopi mengharuskan Anda mengganti seluruh unit.
                Sering kali masalah engsel turun, roda macet, atau sambungan las retak dapat
                diperbaiki langsung di rumah dalam satu kali kunjungan terjadwal.
              </MKTypography>

              <MKBox sx={{ overflowX: "auto", mb: 3 }}>
                <MKBox
                  component="table"
                  width="100%"
                  sx={{
                    borderCollapse: "collapse",
                    border: "1px solid #D6D9DE",
                    "& th, & td": { border: "1px solid #D6D9DE", p: 1.5, textAlign: "left", fontSize: "0.92rem" },
                    "& th": { backgroundColor: "#F7F8F9", fontWeight: 700 },
                  }}
                >
                  <thead>
                    <tr>
                      <th>Jenis Perbaikan</th>
                      <th>Skema &amp; Kisaran Awal</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Las Sambungan Ringan / Per Titik (volume banyak)</strong></td>
                      <td>Rp 10.000 – Rp 25.000 / titik (dengan minimum kunjungan)</td>
                    </tr>
                    <tr>
                      <td><strong>Perbaikan Engsel Pagar Turun / Patah</strong></td>
                      <td>Mulai Rp 150.000 – Rp 350.000 / paket kunjungan</td>
                    </tr>
                    <tr>
                      <td><strong>Ganti Roda Pagar Sliding (2 roda + setting rel)</strong></td>
                      <td>Mulai Rp 250.000 – Rp 450.000 (tergantung tipe roda)</td>
                    </tr>
                    <tr>
                      <td><strong>Tambal Besi Hollow Keropos / Ganti Batang Bawah</strong></td>
                      <td>Dikonfirmasi dari foto kerusakan &amp; panjang besi</td>
                    </tr>
                    <tr>
                      <td><strong>Perkuatan Rangka &amp; Ganti Atap Kanopi Bocor</strong></td>
                      <td>Borongan sesuai luas lembar atap &amp; sealant/talang</td>
                    </tr>
                  </tbody>
                </MKBox>
              </MKBox>

              <MKTypography variant="h2" mt={4} mb={2}>
                Kapan Sebaiknya Servis vs Ganti Baru?
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3, mb: 3 }}>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Cukup Diservis:</strong> Jika kerusakan hanya di engsel, roda bearing,
                    grendel/kunci, atau 1–2 batang besi bawah yang mulai berkarat sedangkan rangka
                    utama masih tebal dan kokoh.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Disarankan Ganti Baru:</strong> Jika lebih dari 50% rangka utama sudah
                    keropos/tipis dari dalam sehingga sulit dilas ulang dengan kuat.
                  </MKTypography>
                </li>
              </MKBox>

              <FaqSection title="Pertanyaan Umum Biaya Las Panggilan" items={faqs} />

              <MKBox bgColor="dark" borderRadius="md" p={4} textAlign="center" mb={4}>
                <MKTypography variant="h4" color="white" mb={1.5}>
                  Kirim Foto Kerusakan untuk Cek Estimasi Cepat
                </MKTypography>
                <MKTypography variant="body2" color="white" opacity={0.85} mb={3}>
                  Kirim foto bagian yang rusak dan alamat Anda di Depok, Pamulang, Ciputat, atau BSD
                  untuk konfirmasi biaya dan jadwal kunjungan dari workshop Pondok Petir.
                </MKTypography>
                <MKButton color="primary" size="large" onClick={handleWhatsApp}>
                  Kirim Foto via WhatsApp
                </MKButton>
              </MKBox>

              <MKTypography variant="h5" mb={1.5}>
                Baca Juga &amp; Layanan Terkait
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3 }}>
                <li><Link to="/las-panggilan">Layanan Jasa Las Panggilan Terdekat Depok &amp; Pamulang</Link></li>
                <li><Link to="/las-pagar">Layanan Pembuatan Pagar Besi Minimalis Baru</Link></li>
                <li><Link to="/blog/harga-jasa-las-terbaru-2026">Daftar Biaya Las Besi per Meter 2026</Link></li>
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

export default HargaLasPanggilanPerTitik;
