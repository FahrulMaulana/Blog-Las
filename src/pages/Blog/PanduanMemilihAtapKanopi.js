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
import footerRoutes from "footer.routes";
import { trackWhatsAppClick } from "utils/analytics";
import heroImg from "assets/images/kanopi11.webp";

const faqs = [
  {
    q: "Atap kanopi mana yang paling tidak berisik saat hujan deras?",
    a: "Alderon twinwall (berongga ganda) dan spandek berpasir memiliki peredaman suara hujan lebih baik dibanding spandek polos atau polycarbonate tipis. Kemiringan rangka dan kerapatan sekrup juga berpengaruh pada suara dan kebocoran.",
  },
  {
    q: "Lebih kuat rangka kanopi besi hollow galvanis atau baja ringan?",
    a: "Keduanya bisa kokoh bila profil, ketebalan, dan jarak tumpuannya sesuai bentang. Besi hollow galvanis umum dipilih untuk tampilan minimalis rapi dan bentang lebar tanpa banyak kolom, sedangkan baja ringan lebih ekonomis dan ringan untuk bentang standar.",
  },
  {
    q: "Apakah atap polycarbonate cocok untuk carport yang terkena matahari penuh?",
    a: "Polycarbonate meneruskan cahaya alami sehingga area tidak gelap, namun rasa panas lebih terasa dibanding Alderon twinwall. Pilih ketebalan yang memadai dan pastikan pelapisan UV mengarah ke atas saat pemasangan.",
  },
  {
    q: "Bagaimana cara mendapatkan estimasi pemasangan kanopi di Depok atau Tangsel?",
    a: "Kirim perkiraan panjang × lebar area, foto dinding tumpuan, jenis rangka dan atap yang diinginkan, serta alamat melalui WhatsApp 081212154019 untuk menjadwalkan survei pengukuran.",
  },
];

function PanduanMemilihAtapKanopi() {
  const canonical =
    "https://indianjayalas.com/blog/panduan-memilih-atap-kanopi-alderon-spandek-polycarbonate";

  const handleWhatsApp = () => {
    trackWhatsAppClick("blog_atap_kanopi");
    window.open(
      "https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20pilihan%20atap%20kanopi%20Alderon%20atau%20Spandek",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Atap Kanopi Alderon vs Spandek vs Polycarbonate: Mana Lebih Awet?</title>
        <meta
          name="description"
          content="Bandingkan atap kanopi Alderon twinwall, spandek pasir & polycarbonate: redam panas, suara hujan, cahaya, serta rangka besi hollow vs baja ringan."
        />
        <meta
          name="keywords"
          content="kanopi alderon vs spandek, perbandingan atap kanopi, atap kanopi tidak berisik, rangka hollow vs baja ringan, tips pilih kanopi carport"
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Panduan Memilih Atap Kanopi: Alderon, Spandek, atau Polycarbonate?"
        />
        <meta
          property="og:description"
          content="Bandingkan peredam panas, suara hujan, pencahayaan, dan pilihan rangka sebelum memasang kanopi carport atau teras."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://indianjayalas.com/kanopi-preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:title"
          content="Panduan Memilih Atap Kanopi: Alderon, Spandek, atau Polycarbonate?"
        />
        <meta
          property="twitter:description"
          content="Bandingkan Alderon, spandek pasir, polycarbonate, dan rangka hollow vs baja ringan untuk kanopi rumah."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/kanopi-preview.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: "Panduan Memilih Atap Kanopi: Alderon, Spandek, atau Polycarbonate?",
            description:
              "Perbandingan lengkap atap kanopi Alderon, spandek pasir, polycarbonate, dan galvalum beserta pilihan rangka hollow vs baja ringan.",
            image: "https://indianjayalas.com/kanopi-preview.jpg",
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
            { name: "Panduan Atap Kanopi", path: "/blog/panduan-memilih-atap-kanopi-alderon-spandek-polycarbonate", url: canonical },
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
                  Panduan Memilih Atap Kanopi: Alderon, Spandek, atau Polycarbonate?
                </MKTypography>
                <MKTypography variant="body1" color="white" opacity={0.9}>
                  Kenali karakter peredam panas, suara hujan, kebutuhan cahaya, dan kecocokan rangka
                  sebelum menentukan spesifikasi kanopi rumah Anda.
                </MKTypography>
              </Grid>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 4 }, mt: -5, mb: 4 }}>
          <Container maxWidth="md">
            <MKBox py={3}>
              <MKTypography variant="h2" mb={2}>
                Kenapa Pilihan Atap Kanopi Menentukan Kenyamanan Harian?
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={3}>
                Banyak pemilik rumah di Depok, Pamulang, BSD, dan sekitarnya fokus hanya pada harga
                per meter persegi saat memesan kanopi. Padahal, jenis penutup atap sangat menentukan
                suhu di bawah carport, tingkat kebisingan saat hujan tropis, hingga seberapa terang
                ruang tamu yang berbatasan dengan teras.
              </MKTypography>

              <MKTypography variant="h3" mt={4} mb={2}>
                Perbandingan 4 Jenis Atap Kanopi Paling Populer
              </MKTypography>

              <MKBox sx={{ overflowX: "auto", mb: 3 }}>
                <MKBox
                  component="table"
                  width="100%"
                  sx={{
                    borderCollapse: "collapse",
                    border: "1px solid #D6D9DE",
                    "& th, & td": {
                      border: "1px solid #D6D9DE",
                      p: 1.5,
                      textAlign: "left",
                      fontSize: "0.92rem",
                    },
                    "& th": {
                      backgroundColor: "#F7F8F9",
                      fontWeight: 700,
                      color: "#141516",
                    },
                  }}
                >
                  <thead>
                    <tr>
                      <th>Jenis Atap</th>
                      <th>Redam Panas</th>
                      <th>Suara Hujan</th>
                      <th>Cahaya Masuk</th>
                      <th>Cocok Untuk</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Alderon Twinwall (uPVC)</strong></td>
                      <td>Tinggi (berongga)</td>
                      <td>Sangat senyap</td>
                      <td>Teduh / buram</td>
                      <td>Carport utama, teras santai</td>
                    </tr>
                    <tr>
                      <td><strong>Spandek Berpasir</strong></td>
                      <td>Menengah</td>
                      <td>Lebih redam</td>
                      <td>Tertutup penuh</td>
                      <td>Carport ekonomis, area jemur</td>
                    </tr>
                    <tr>
                      <td><strong>Spandek Polos / Galvalum</strong></td>
                      <td>Standar</td>
                      <td>Cukup nyaring</td>
                      <td>Tertutup penuh</td>
                      <td>Gudang, ruko, area servis</td>
                    </tr>
                    <tr>
                      <td><strong>Polycarbonate / Solarflat</strong></td>
                      <td>Menengah</td>
                      <td>Sedang</td>
                      <td>Tembus cahaya</td>
                      <td>Teras belakang, void jemuran</td>
                    </tr>
                  </tbody>
                </MKBox>
              </MKBox>

              <MKTypography variant="h2" mt={4} mb={2}>
                Perbedaan Alderon RS (Single Layer) vs Alderon Twinwall (Double Layer)
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={2}>
                Banyak pemilik rumah bingung karena harga kanopi Alderon antar bengkel bisa terpaut
                Rp 150.000–Rp 250.000/m². Penyebab utamanya adalah perbedaan dua seri Alderon:
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3, mb: 3 }}>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Alderon RS (Single Layer / 1 Lapis, tebal ±1,2 mm):</strong> Lebih tipis
                    dan ringan, tahan karat dibanding seng, dengan anggaran lebih hemat (kisaran
                    terpasang Rp 400.000–Rp 520.000/m² tergantung rangka). Peredaman panas dan suara
                    hujannya di bawah versi Twinwall.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Alderon Twinwall (Double Layer Berongga, tebal ±10 mm):</strong> Memiliki
                    rongga udara di dalam lembaran uPVC sehingga jauh lebih adem saat siang terik dan
                    senyap saat hujan deras (kisaran terpasang Rp 480.000–Rp 680.000/m² dengan rangka
                    besi hollow).
                  </MKTypography>
                </li>
              </MKBox>
              <MKTypography variant="body1" color="text" mb={3}>
                Ingin melihat hitungan total untuk ukuran carport rumah standar? Baca{" "}
                <Link to="/blog/biaya-pasang-kanopi-carport-3x5-meter">
                  simulasi biaya pasang kanopi carport 3×5 meter (15 m²)
                </Link>
                .
              </MKTypography>

              <MKTypography variant="h3" mt={4} mb={2}>
                Memilih Rangka: Besi Hollow Galvanis vs Baja Ringan
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={2}>
                Selain penutup atap, rangka menentukan kekuatan bentang dan tampilan fasad rumah:
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3, mb: 3 }}>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Besi Hollow Galvanis (40×60 / 40×80 / 50×100):</strong> Tampilan garis
                    tegas dan modern, cocok untuk kanopi minimalis, bisa dicat warna hitam doff,
                    abu-abu industrial, atau putih sesuai fasad rumah.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Baja Ringan Kanal C:</strong> Bobot ringan, waktu pemasangan relatif
                    ringkas, dan anggaran lebih hemat untuk bentang standar carport perumahan.
                  </MKTypography>
                </li>
              </MKBox>

              <MKTypography variant="h3" mt={4} mb={2}>
                3 Hal Teknis yang Wajib Dicek Saat Survei
              </MKTypography>
              <MKBox component="ol" sx={{ pl: 3, mb: 4 }}>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Arah kemiringan &amp; talang air:</strong> Pastikan air hujan tidak
                    mengarah ke dinding tetangga atau memercik balik ke teras.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Kondisi dinding &amp; tiang tumpuan:</strong> Periksa apakah dinding
                    mampu menahan dynabolt rangka atau memerlukan tiang tambahan.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Ketebalan material tertulis:</strong> Tanyakan spesifikasi ukuran profil
                    dan ketebalan dalam milimeter sebelum pekerjaan dimulai.
                  </MKTypography>
                </li>
              </MKBox>

              <MKTypography variant="h3" mt={4} mb={2}>
                Pertanyaan Umum Seputar Atap Kanopi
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
                  Ingin Diskusikan Spesifikasi Kanopi Rumah Anda?
                </MKTypography>
                <MKTypography variant="body2" color="white" opacity={0.85} mb={3}>
                  Kirim foto carport atau teras beserta perkiraan panjang × lebar untuk mendapatkan
                  saran material dan jadwal survei dari workshop Pondok Petir.
                </MKTypography>
                <MKButton color="primary" size="large" onClick={handleWhatsApp}>
                  Konsultasi via WhatsApp
                </MKButton>
              </MKBox>

              <MKTypography variant="h5" mb={1.5}>
                Baca Juga &amp; Layanan Terkait
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3 }}>
                <li>
                  <Link to="/las-kanopi">Layanan Jasa Las Kanopi Depok &amp; Tangerang Selatan</Link>
                </li>
                <li>
                  <Link to="/blog/harga-jasa-las-terbaru-2026">
                    Estimasi Biaya Jasa Las: Satuan dan Spesifikasi
                  </Link>
                </li>
                <li>
                  <Link to="/blog/cara-menghitung-biaya-las-dan-persiapan-survei">
                    Cara Menghitung Luas Kanopi &amp; Checklist Survei
                  </Link>
                </li>
                <li>
                  <Link to="/jasa-las-depok">Jasa Las Depok</Link> ·{" "}
                  <Link to="/jasa-las-bsd">Jasa Las BSD</Link> ·{" "}
                  <Link to="/jasa-las-pamulang">Jasa Las Pamulang</Link>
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

export default PanduanMemilihAtapKanopi;
