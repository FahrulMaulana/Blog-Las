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
import heroImg from "assets/images/tangga/tangga1.webp";

const faqs = [
  {
    q: "Apakah stainless steel 201 bisa berkarat jika dipasang di luar ruangan?",
    a: "Stainless 201 memiliki kadar nikel lebih rendah dibanding 304 sehingga jika sering terpapar hujan asam, kelembapan tinggi, atau jarang dibersihkan di area outdoor, bintik oksidasi dapat muncul lebih cepat. Untuk area luar ruangan, grade 304 jauh lebih disarankan.",
  },
  {
    q: "Bagaimana cara membedakan pipa stainless 201 dan 304?",
    a: "Secara kasat mata keduanya terlihat sangat mirip. Identifikasi akurat dilakukan lewat label/stamping pabrik pada batang pipa atau cairan uji kimia (stainless test liquid), bukan sekadar tes magnet karena proses pengerjaan dingin bisa memengaruhi sifat magnetik.",
  },
  {
    q: "Untuk railing tangga dalam rumah, cukup pakai stainless 201 atau harus 304?",
    a: "Untuk tangga interior yang kering dan terlindung dari hujan, stainless 201 dengan ketebalan pipa memadai umumnya sudah cukup ekonomis dan rapi. Namun untuk balkon luar, pagar depan, atau dekat kolam renang, pilih grade 304.",
  },
];

function PerbedaanStainless201Vs304() {
  const canonical = "https://indianjayalas.com/blog/perbedaan-stainless-201-dan-304-untuk-pagar-railing";

  const handleWhatsApp = () => {
    trackWhatsAppClick("blog_stainless_201_304");
    window.open(
      "https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20pembuatan%20pagar%20atau%20railing%20stainless%20201%20vs%20304",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Perbedaan Stainless 201 dan 304 untuk Pagar &amp; Railing: Mana Lebih Tepat?</title>
        <meta
          name="description"
          content="Bandingkan stainless steel grade 201 vs 304 untuk pagar rumah, railing tangga & balkon: ketahanan karat, finishing kilap/hairline, harga, dan saran pemakaian."
        />
        <meta
          name="keywords"
          content="perbedaan stainless 201 dan 304, pagar stainless 201 vs 304, railing tangga stainless, harga las stainless per meter, pilih grade stainless"
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Perbedaan Stainless 201 dan 304 untuk Pagar & Railing" />
        <meta
          property="og:description"
          content="Panduan memilih grade stainless 201 vs 304 agar pagar dan railing tangga awet sesuai kondisi indoor maupun outdoor."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://indianjayalas.com/stainless-preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Perbedaan Stainless 201 dan 304 untuk Pagar & Railing" />
        <meta
          property="twitter:description"
          content="Perbandingan ketahanan korosi, harga, dan pemakaian stainless 201 vs 304 untuk pagar & railing."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/stainless-preview.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: "Perbedaan Stainless 201 dan 304 untuk Pagar & Railing: Mana Lebih Tepat?",
            description:
              "Perbandingan lengkap stainless steel grade 201 dan 304 untuk pagar, railing tangga, dan balkon rumah.",
            image: "https://indianjayalas.com/stainless-preview.jpg",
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
          { name: "Las Stainless", route: "/las-stainless" },
          { name: "Tangga & Railing", route: "/las-railing-tangga" },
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
            { name: "Stainless 201 vs 304", path: "/blog/perbedaan-stainless-201-dan-304-untuk-pagar-railing", url: canonical },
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
                  Perbedaan Stainless 201 dan 304 untuk Pagar &amp; Railing
                </MKTypography>
                <MKTypography variant="body1" color="white" opacity={0.9}>
                  Pahami perbedaan grade material, ketahanan lembap, dan pilihan finishing mirror vs
                  hairline sebelum memesan pekerjaan las stainless.
                </MKTypography>
              </Grid>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 4 }, mt: -5, mb: 4 }}>
          <Container maxWidth="md">
            <MKBox py={3}>
              <MKTypography variant="h2" mb={2}>
                Tabel Perbandingan Stainless Steel 201 vs 304
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={3}>
                Saat meminta penawaran pagar atau railing stainless, perbedaan harga antar bengkel
                sering kali disebabkan oleh grade material yang digunakan (201 atau 304) serta
                ketebalan pipa (0,8 mm, 1,0 mm, atau 1,2 mm).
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
                      <th>Aspek</th>
                      <th>Stainless Grade 201</th>
                      <th>Stainless Grade 304</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Ketahanan Korosi</strong></td>
                      <td>Baik untuk area kering / indoor</td>
                      <td>Lebih tinggi untuk outdoor &amp; area lembap</td>
                    </tr>
                    <tr>
                      <td><strong>Harga Material</strong></td>
                      <td>Lebih ekonomis</td>
                      <td>Lebih tinggi (kandungan nikel lebih besar)</td>
                    </tr>
                    <tr>
                      <td><strong>Rekomendasi Lokasi</strong></td>
                      <td>Railing tangga dalam rumah, pegangan koridor</td>
                      <td>Pagar depan, railing balkon luar, dekat kolam</td>
                    </tr>
                    <tr>
                      <td><strong>Pilihan Finishing</strong></td>
                      <td>Kilap (Mirror) / Doff (Hairline)</td>
                      <td>Kilap (Mirror) / Doff (Hairline)</td>
                    </tr>
                  </tbody>
                </MKBox>
              </MKBox>

              <MKTypography variant="h2" mt={4} mb={2}>
                Pentingnya Pengelasan Argon (TIG) &amp; Poles Sambungan
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={3}>
                Selain pemilihan grade, kerapian pekerjaan stainless sangat bergantung pada teknik
                las argon (TIG) dan pemolesan bekas las (*buffing*). Sambungan yang dibersihkan dan
                dipoles halus tidak hanya terlihat mulus, tetapi juga mencegah kotoran serta air
                mengendap di celah las yang memicu bercak kusam.
              </MKTypography>

              <FaqSection title="Pertanyaan Umum Stainless 201 vs 304" items={faqs} />

              <MKBox bgColor="dark" borderRadius="md" p={4} textAlign="center" mb={4}>
                <MKTypography variant="h4" color="white" mb={1.5}>
                  Konsultasikan Grade Stainless Sesuai Kebutuhan Anda
                </MKTypography>
                <MKTypography variant="body2" color="white" opacity={0.85} mb={3}>
                  Ceritakan lokasi pemasangan (indoor/outdoor) dan ukuran area untuk mendapatkan
                  rekomendasi grade, ketebalan pipa, dan estimasi harga.
                </MKTypography>
                <MKButton color="primary" size="large" onClick={handleWhatsApp}>
                  Konsultasi Stainless via WhatsApp
                </MKButton>
              </MKBox>

              <MKTypography variant="h5" mb={1.5}>
                Baca Juga &amp; Layanan Terkait
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3 }}>
                <li><Link to="/las-stainless">Layanan Jasa Las Stainless Steel Depok &amp; Tangsel</Link></li>
                <li><Link to="/las-railing-tangga">Layanan Tangga Besi &amp; Railing Balkon</Link></li>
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

export default PerbedaanStainless201Vs304;
