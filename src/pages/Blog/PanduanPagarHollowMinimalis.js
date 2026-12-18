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
import heroImg from "assets/images/pagar/pagar1.webp";

const faqs = [
  {
    q: "Berapa ketebalan besi hollow yang ideal untuk pagar rumah minimalis?",
    a: "Untuk rangka utama (frame) pagar, ketebalan 1,4 mm hingga 1,8 mm lebih disarankan agar pintu tidak mudah melendut dan lasan tetap kuat. Untuk kisi-kisi atau jari-jari dalam, ketebalan 1,2 mm hingga 1,4 mm umum digunakan.",
  },
  {
    q: "Apa keunggulan besi hollow galvanis dibanding besi hollow hitam biasa?",
    a: "Besi hollow galvanis sudah memiliki lapisan seng pelindung yang memperlambat korosi pada area luar ruangan, terutama di bagian dalam pipa yang tidak terjangkau kuas cat. Namun finishing cat dasar anti karat dan dempul sambungan tetap penting.",
  },
  {
    q: "Lebih baik pagar sliding (geser) atau pagar swing (dorong/lipat)?",
    a: "Pagar sliding hemat ruang carport karena bergerak menyamping sepanjang dinding, tetapi membutuhkan bentang tembok samping yang cukup dan rel bawah yang rata. Pagar lipat cocok bila ruang samping terbatas.",
  },
  {
    q: "Bagaimana cara menghitung estimasi biaya pagar besi?",
    a: "Umumnya dihitung dari luas bidang pagar dalam m² (panjang × tinggi) atau per meter lari untuk tinggi standar tertentu. Pastikan satuan ukur, rel, roda, engsel, serta kunci ikut dikonfirmasi pada penawaran.",
  },
];

function PanduanPagarHollowMinimalis() {
  const canonical =
    "https://indianjayalas.com/blog/panduan-memilih-pagar-besi-hollow-galvanis-minimalis";

  const handleWhatsApp = () => {
    trackWhatsAppClick("blog_pagar_hollow");
    window.open(
      "https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20pembuatan%20pagar%20besi%20hollow%20minimalis",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Ukuran &amp; Jenis Besi Hollow Galvanis untuk Pagar Minimalis (Tabel mm)</title>
        <meta
          name="description"
          content="Tabel ukuran besi hollow untuk pagar (40x60, 40x40, 20x40), ketebalan ideal 1,2–1,8 mm, bedanya hollow galvanis vs besi hitam & tips cat anti karat."
        />
        <meta
          name="keywords"
          content="ukuran besi hollow untuk pagar, ketebalan besi hollow pagar, pagar hollow galvanis, pagar minimalis sliding, tips buat pagar besi"
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Panduan Memilih Pagar Besi Minimalis: Ukuran Hollow, Ketebalan & Finishing"
        />
        <meta
          property="og:description"
          content="Cara menentukan ukuran profil hollow, ketebalan besi, cat anti karat, dan mekanisme bukaan pagar rumah agar awet dan presisi."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://indianjayalas.com/pagar-preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:title"
          content="Panduan Memilih Pagar Besi Minimalis: Ukuran Hollow & Ketebalan"
        />
        <meta
          property="twitter:description"
          content="Panduan spesifikasi pagar besi hollow galvanis minimalis: ukuran frame, ketebalan, dan sistem bukaan."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/pagar-preview.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline:
              "Panduan Memilih Pagar Besi Minimalis: Ukuran Hollow, Ketebalan & Finishing",
            description:
              "Panduan lengkap memilih ukuran besi hollow, ketebalan ideal, keunggulan galvanis, cat dasar anti karat, serta sistem bukaan pagar.",
            image: "https://indianjayalas.com/pagar-preview.jpg",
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
            { name: "Panduan Pagar Hollow", path: "/blog/panduan-memilih-pagar-besi-hollow-galvanis-minimalis", url: canonical },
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
                  Panduan Memilih Pagar Besi Minimalis: Ukuran Hollow &amp; Finishing
                </MKTypography>
                <MKTypography variant="body1" color="white" opacity={0.9}>
                  Pastikan pagar rumah Anda kokoh, tidak cepat turun pada engsel, dan tahan cuaca
                  dengan memilih spesifikasi material yang tepat.
                </MKTypography>
              </Grid>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 4 }, mt: -5, mb: 4 }}>
          <Container maxWidth="md">
            <MKBox py={3}>
              <MKTypography variant="h2" mb={2}>
                Komponen Utama Spesifikasi Pagar Besi Minimalis
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={3}>
                Dua pagar dengan model yang terlihat mirip di foto bisa memiliki usia pakai dan harga
                yang berbeda jauh. Perbedaan terbesar biasanya terletak pada jenis besi (hollow
                galvanis vs besi hitam), ukuran profil, ketebalan dinding besi (mm), dan tahap
                pengecatan.
              </MKTypography>

              <MKTypography variant="h3" mt={4} mb={2}>
                Referensi Ukuran Profil &amp; Ketebalan Besi Hollow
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
                      <th>Bagian Pagar</th>
                      <th>Profil Umum</th>
                      <th>Rekomendasi Ketebalan</th>
                      <th>Fungsi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Frame / Rangka Luar</strong></td>
                      <td>Hollow 40×60 atau 40×40</td>
                      <td>1,4 mm – 1,8 mm</td>
                      <td>Menjaga struktur pagar kaku dan stabil</td>
                    </tr>
                    <tr>
                      <td><strong>Kisi-Kisi / Jari-Jari</strong></td>
                      <td>Hollow 20×40 atau 20×20</td>
                      <td>1,2 mm – 1,4 mm</td>
                      <td>Pengisi vertikal/horizontal sesuai motif</td>
                    </tr>
                    <tr>
                      <td><strong>Kombinasi Plat / GRC / Woodplank</strong></td>
                      <td>Frame 40×60 + plat/list</td>
                      <td>Frame min. 1,6 mm</td>
                      <td>Privasi tinggi &amp; aksen modern</td>
                    </tr>
                    <tr>
                      <td><strong>Rel &amp; Roda Sliding</strong></td>
                      <td>Besi siku + as bulat / rel U</td>
                      <td>Sesuai bobot daun pintu</td>
                      <td>Menjamin dorongan pintu tetap ringan</td>
                    </tr>
                  </tbody>
                </MKBox>
              </MKBox>

              <MKTypography variant="h2" mt={4} mb={2}>
                Besi Hollow &ldquo;Full&rdquo; vs &ldquo;Banci&rdquo; &amp; Cara Menghitung Kebutuhan Batang
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={2}>
                Saat membandingkan penawaran pagar besi hollow galvanis, istilah <strong>full</strong>{" "}
                dan <strong>banci (toleransi)</strong> sangat menentukan kekokohan jangka panjang.
                Besi hollow 40×60 berlabel 1,4 mm &ldquo;banci&rdquo; bisa saja memiliki ketebalan
                aktual hanya 1,0–1,1 mm, sehingga mudah penyok saat dilas dan berisiko melendut pada
                pintu sliding bentang lebar. Mintalah kejelasan ketebalan aktual (toleransi wajar ≤
                0,1–0,2 mm) sebelum pengerjaan.
              </MKTypography>

              <MKTypography variant="h3" mt={3} mb={2}>
                Cara Menghitung Kebutuhan Besi Hollow untuk Pagar (Simulasi 4 m × 1,5 m)
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={2}>
                Panjang standar 1 batang besi hollow di toko material Indonesia adalah{" "}
                <strong>6 meter</strong>. Berikut contoh perkiraan kebutuhan untuk pagar minimalis
                lebar 4 meter × tinggi 1,5 meter (jarak antar kisi 8–10 cm):
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3, mb: 3 }}>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Rangka Utama (Hollow 40×60 atau 40×40):</strong> Keliling 2 daun pintu
                    atau 1 bidang sliding = 2 × (4 m + 1,5 m) + tulangan tengah ≈ 14–16 meter →{" "}
                    <strong>3 batang (6 m)</strong> termasuk cadangan potongan.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Kisi-Kisi / Jari-Jari Vertikal (Hollow 20×40):</strong> Lebar 400 cm
                    dibagi jarak as 10 cm ≈ 38–40 bilah × tinggi 1,42 m ≈ 55–57 meter →{" "}
                    <strong>10 batang (6 m)</strong> (sudah memperhitungkan sisa potongan / waste).
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Komponen Pendukung:</strong> Rel besi siku + as bulat (untuk sliding),
                    roda bearing, engsel bubut (untuk swing/lipat), grendel, rumah kunci, cat epoxy
                    antikarat, dan cat finish.
                  </MKTypography>
                </li>
              </MKBox>

              <MKTypography variant="body1" color="text" mb={3}>
                Tertarik kombinasi modern yang sedang tren? Lihat{" "}
                <Link to="/blog/model-pagar-besi-minimalis-laser-cutting-woodplank">
                  panduan model pagar laser cutting &amp; kombinasi woodplank GRC
                </Link>
                .
              </MKTypography>

              <MKTypography variant="h3" mt={4} mb={2}>
                Finishing Cat yang Menentukan Keawetan Pagar Outdoor
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={2}>
                Karena pagar terkena hujan dan panas langsung setiap hari, pastikan tahap finishing
                mencakup:
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3, mb: 4 }}>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Gerinda &amp; dempul sambungan las:</strong> Menutup pori sambungan agar
                    air hujan tidak merembes ke dalam pipa hollow.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Cat dasar anti karat (epoxy / zinc chromate):</strong> Membantu daya
                    rekat cat akhir pada permukaan galvanis.
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" color="text" mb={1}>
                    <strong>Cat semprot (spray finish):</strong> Menghasilkan lapisan warna yang
                    merata, halus, dan rapi pada sudut-sudut kisi.
                  </MKTypography>
                </li>
              </MKBox>

              <MKTypography variant="h3" mt={4} mb={2}>
                Pertanyaan Umum Seputar Pagar Besi Minimalis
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
                  Siapkan Ukuran &amp; Model Pagar Impian Anda
                </MKTypography>
                <MKTypography variant="body2" color="white" opacity={0.85} mb={3}>
                  Kirim foto bukaan depan rumah dan contoh model pagar melalui WhatsApp untuk
                  diskusi ketebalan hollow, sistem bukaan, dan jadwal survei.
                </MKTypography>
                <MKButton color="primary" size="large" onClick={handleWhatsApp}>
                  Konsultasi Pagar via WhatsApp
                </MKButton>
              </MKBox>

              <MKTypography variant="h5" mb={1.5}>
                Baca Juga &amp; Layanan Terkait
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3 }}>
                <li>
                  <Link to="/las-pagar">Layanan Jasa Las Pagar Besi Hollow &amp; Minimalis</Link>
                </li>
                <li>
                  <Link to="/las-stainless">Layanan Jasa Las Pagar &amp; Railing Stainless</Link>
                </li>
                <li>
                  <Link to="/blog/harga-jasa-las-terbaru-2026">
                    Estimasi Biaya Jasa Las: Satuan dan Spesifikasi
                  </Link>
                </li>
                <li>
                  <Link to="/jasa-las-depok">Jasa Las Depok</Link> ·{" "}
                  <Link to="/jasa-las-ciputat">Jasa Las Ciputat</Link> ·{" "}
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

export default PanduanPagarHollowMinimalis;
