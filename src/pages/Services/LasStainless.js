/* eslint-disable prettier/prettier */
import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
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
import bgImage from "assets/images/kusen/kusen3.webp";
import tangga1 from "assets/images/tangga/tangga1.webp";
import tangga2 from "assets/images/tangga/tangga2.webp";
import tangga3 from "assets/images/tangga/tangga3.webp";

const stainlessGallery = [
  { src: tangga1, alt: "Railing tangga stainless steel minimalis Depok", caption: "Railing Tangga Minimalis" },
  { src: tangga2, alt: "Pemasangan railing balkon dan pegangan tangga Tangsel", caption: "Railing Balkon & Tangga" },
  { src: tangga3, alt: "Konstruksi tangga besi dan stainless BSD Ciputat", caption: "Konstruksi Presisi" },
  { src: bgImage, alt: "Finishing konstruksi logam dan kusen Indian Jaya Las", caption: "Finishing Bersih & Rapi" },
];

const stainlessFaqs = [
  {
    q: "Apa perbedaan stainless steel grade 201 dan grade 304?",
    a: "Grade 201 cocok untuk penggunaan indoor atau area terlindung dengan anggaran lebih hemat, sedangkan grade 304 memiliki kandungan nikel lebih tinggi sehingga lebih tahan terhadap kelembapan dan paparan luar ruangan.",
  },
  {
    q: "Apakah Indian Jaya Las mengerjakan railing tangga dan balkon stainless?",
    a: "Ya, kami melayani pembuatan pagar stainless, railing tangga, railing balkon, serta kanopi rangka stainless dengan pilihan finishing kilap (mirror) maupun doff (hairline). Lihat juga halaman khusus Tangga & Railing.",
  },
  {
    q: "Bagaimana cara perawatan permukaan stainless agar tetap bersih?",
    a: "Bersihkan secara berkala dari debu dan cipratan air hujan memakai kain lembut, lalu keringkan. Untuk panduan lengkap memilih grade, baca artikel perbedaan stainless 201 dan 304 di blog kami.",
  },
];

function LasStainless() {
  const handleWhatsApp = () => {
    trackWhatsAppClick("service_las_stainless");
    window.open(
      "https://wa.me/6281212154019?text=Halo, saya ingin konsultasi tentang jasa las stainless",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Jasa Las Stainless Steel Depok - Pagar, Railing, Kanopi | Indian Jaya Las</title>
        <meta
          name="description"
          content="Jasa las stainless steel di Depok & Tangerang Selatan. Pagar stainless, railing tangga, kanopi stainless. Pilihan grade dan finishing sesuai kebutuhan. Telp 081212154019"
        />
        <meta
          name="keywords"
          content="jasa las stainless depok, pagar stainless, railing tangga stainless, harga stainless per meter"
        />
        <link rel="canonical" href="https://indianjayalas.com/las-stainless" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Jasa Las Stainless Steel Depok - Pagar, Railing, Kanopi | Indian Jaya Las" />
        <meta
          property="og:description"
          content="Jasa las stainless steel di Depok & Tangerang Selatan. Diskusikan grade 201/304, ketebalan pipa, dan finishing sesuai kebutuhan."
        />
        <meta property="og:url" content="https://indianjayalas.com/las-stainless" />
        <meta property="og:image" content="https://indianjayalas.com/stainless-preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Jasa Las Stainless Steel Depok | Indian Jaya Las" />
        <meta
          property="twitter:description"
          content="Pembuatan pagar, railing tangga, dan balkon stainless steel dengan pilihan grade serta finishing."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/stainless-preview.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Jasa Las Stainless Steel",
            url: "https://indianjayalas.com/las-stainless",
            description:
              "Jasa pembuatan pagar, railing tangga, balkon, dan konstruksi stainless steel dengan pilihan grade 201 dan 304 di Depok dan Tangerang Selatan.",
            areaServed: ["Depok", "Pamulang", "BSD", "Ciputat", "Serpong", "Sawangan", "Cinere"],
            provider: {
              "@type": "LocalBusiness",
              name: "Indian Jaya Las",
              url: "https://indianjayalas.com",
              telephone: "081212154019",
              address: {
                "@type": "PostalAddress",
                streetAddress: "JL.BAMBU KUNING RT 006 RW 001 PONDOK PETIR",
                addressLocality: "Bojongsari",
                addressRegion: "Depok",
                postalCode: "16516",
                addressCountry: "ID",
              },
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
          { name: "Las Tralis", route: "/las-tralis" },
          { name: "Las Stainless", route: "/las-stainless" },
          { name: "Las Panggilan", route: "/las-panggilan" },
        ]}
        action={{
          type: "external",
          route: "https://wa.me/6281212154019",
          label: "Hubungi Kami",
          color: "info",
        }}
        sticky
      />

      <MKBox component="main" id="main-content">

      <Breadcrumb items={[
        { name: "Beranda", path: "/", url: "https://indianjayalas.com/" },
        { name: "Las Stainless", path: "/las-stainless", url: "https://indianjayalas.com/las-stainless" },
      ]} />

      <MKBox
        minHeight="48vh"
        width="100%"
        sx={{
          backgroundImage: `linear-gradient(135deg, rgba(20, 21, 22, 0.82) 0%, rgba(164, 29, 57, 0.48) 100%), url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderBottom: "4px solid #A41D39",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 6,
        }}
      >
        <Container>
          <Grid container item xs={12} lg={8} justifyContent="center" mx="auto">
            <MKTypography
              variant="h1"
              color="white"
              textAlign="center"
              sx={({ breakpoints, typography: { size } }) => ({
                [breakpoints.down("md")]: { fontSize: size["3xl"] },
              })}
            >
              Jasa Las Stainless Steel Depok & Tangerang Selatan
            </MKTypography>
            <MKTypography
              variant="h6"
              color="white"
              textAlign="center"
              px={{ xs: 6, lg: 12 }}
              mt={2}
            >
              Pilih Grade, Ketebalan, dan Finishing Sesuai Penggunaan
            </MKTypography>
            <MKBox width="100%" display="flex" justifyContent="center" mt={4}>
              <MKButton color="success" size="large" onClick={handleWhatsApp}>
                Konsultasi Gratis
              </MKButton>
            </MKBox>
          </Grid>
        </Container>
      </MKBox>

      <Card sx={{ p: 2, mx: { xs: 2, lg: 3 }, mt: -8, mb: 4 }}>
        <Container>
          <Grid container spacing={3} sx={{ mt: 6 }}>
            <Grid item xs={12} lg={8}>
              <MKTypography variant="h2" mb={3}>
                Stainless Steel - Material Premium untuk Rumah Modern
              </MKTypography>
              <MKTypography variant="body1" mb={2}>
                Ketahanan korosi stainless steel bergantung pada grade, lingkungan, sambungan,
                serta perawatan; material ini bukan berarti bebas karat dalam semua kondisi. <strong>Indian Jaya Las</strong> ahli dalam
                pembuatan berbagai produk stainless steel untuk rumah dan komersial.
              </MKTypography>

              <MKTypography variant="h3" mt={4} mb={2}>Pertanyaan Sebelum Memilih Stainless</MKTypography>
              <MKTypography variant="body1" color="text" mb={2}>Minta grade material dicantumkan dalam penawaran, bukan hanya istilah stainless. Bahas ketebalan pipa atau plat, dimensi, lingkungan pemasangan, detail sambungan, dan finishing mengkilap atau doff. Untuk railing, sertakan panjang, tinggi, serta foto tangga dan dudukannya.</MKTypography>
              <MKTypography variant="body1" color="text" mb={3}>
                Untuk kebutuhan terkait, lihat <Link to="/las-pagar">alternatif pagar besi hollow</Link>.
                Workshop berada di Pondok Petir, Bojongsari. Bahas lokasi dan akses melalui halaman{" "}
                <Link to="/jasa-las-depok">layanan Depok</Link> atau{" "}
                <Link to="/jasa-las-pamulang">layanan Pamulang</Link>; jadwal survei dikonfirmasi terlebih dahulu.
              </MKTypography>

              <MKTypography variant="h3" mt={4} mb={2}>
                Produk Stainless Steel Kami
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3 }}>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    <strong>Pagar Stainless</strong> - Elegan dan tahan lama
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    <strong>Railing Tangga Stainless</strong> - Modern dan aman
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    <strong>Kanopi Rangka Stainless</strong> - Premium quality
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    <strong>Pintu & Jendela Stainless</strong> - Pilih grade sesuai lingkungan pemasangan
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    <strong>Balkon Stainless</strong> - Estetik dan kuat
                  </MKTypography>
                </li>
              </MKBox>

              <MKTypography variant="h3" mt={4} mb={2}>
                Keunggulan Stainless Steel
              </MKTypography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MKBox bgColor="success" color="white" borderRadius="md" p={2} mb={2}>
                    <MKTypography variant="h6" color="white" mb={1}>
                      ✓ Pilihan Grade
                    </MKTypography>
                    <MKTypography variant="body2" color="white">
                      Sesuaikan grade dengan paparan air, lingkungan, dan kebutuhan perawatan
                    </MKTypography>
                  </MKBox>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MKBox bgColor="info" color="white" borderRadius="md" p={2} mb={2}>
                    <MKTypography variant="h6" color="white" mb={1}>
                      ✓ Awet Puluhan Tahun
                    </MKTypography>
                    <MKTypography variant="body2" color="white">
                      Investasi jangka panjang yang menguntungkan
                    </MKTypography>
                  </MKBox>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MKBox bgColor="warning" color="white" borderRadius="md" p={2} mb={2}>
                    <MKTypography variant="h6" color="white" mb={1}>
                      ✓ Tampilan Premium
                    </MKTypography>
                    <MKTypography variant="body2" color="white">
                      Mengkilap dan elegan
                    </MKTypography>
                  </MKBox>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MKBox bgColor="error" color="white" borderRadius="md" p={2} mb={2}>
                    <MKTypography variant="h6" color="white" mb={1}>
                      ✓ Minim Perawatan
                    </MKTypography>
                    <MKTypography variant="body2" color="white">
                      Tanyakan cara membersihkan sesuai grade dan finishing
                    </MKTypography>
                  </MKBox>
                </Grid>
              </Grid>

              <MKTypography variant="h3" mt={4} mb={2}>
                Estimasi Harga Stainless Steel — Konfirmasi Satuan dan Spesifikasi
              </MKTypography>
              <MKBox
                component="table"
                width="100%"
                sx={{
                  border: "1px solid #ddd",
                  borderCollapse: "collapse",
                  "& td, & th": { border: "1px solid #ddd", padding: "12px" },
                  "& th": { backgroundColor: "#f8f9fa", fontWeight: "bold" },
                }}
              >
                <thead>
                  <tr>
                    <th>
                      <MKTypography variant="body2" fontWeight="bold">
                        Produk Stainless
                      </MKTypography>
                    </th>
                    <th>
                      <MKTypography variant="body2" fontWeight="bold">
                        Estimasi (satuan dikonfirmasi)
                      </MKTypography>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <MKTypography variant="body2">Pagar Stainless</MKTypography>
                    </td>
                    <td>
                      <MKTypography variant="body2">Rp 500.000 - Rp 800.000</MKTypography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <MKTypography variant="body2">Railing Tangga Stainless</MKTypography>
                    </td>
                    <td>
                      <MKTypography variant="body2">Rp 450.000 - Rp 700.000</MKTypography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <MKTypography variant="body2">Balkon Stainless</MKTypography>
                    </td>
                    <td>
                      <MKTypography variant="body2">Rp 600.000 - Rp 900.000</MKTypography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <MKTypography variant="body2">Kanopi Rangka Stainless</MKTypography>
                    </td>
                    <td>
                      <MKTypography variant="body2">Rp 550.000 - Rp 850.000</MKTypography>
                    </td>
                  </tr>
                </tbody>
              </MKBox>

              <MKTypography variant="body2" color="text" mt={2} fontStyle="italic">
                *Kisaran ini bukan penawaran final. Pastikan satuan m panjang atau m² bidang
                pada tiap produk; railing dan kanopi tidak dapat dibandingkan dengan satuan yang
                sama tanpa spesifikasi. Grade, ketebalan, sambungan, finishing, akses pemasangan,
                dan hasil survei menentukan biaya.
              </MKTypography>

              <MKTypography variant="h3" mt={4} mb={2}>
                Cara Pesan Produk Stainless Custom
              </MKTypography>
              <MKBox component="ol" sx={{ pl: 3 }}>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Hubungi kami via WhatsApp di <strong>081212154019</strong>
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Konsultasikan kebutuhan dan pilihan desain
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Sepakati jadwal, biaya, dan kebutuhan survei lokasi
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Pilih grade stainless dan finishing yang sesuai
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Sepakati grade, ketebalan, detail sambungan, dan lingkup pengerjaan
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Periksa sambungan dan finishing saat serah terima
                  </MKTypography>
                </li>
              </MKBox>

              <MKTypography variant="h3" mt={4} mb={2}>
                Area Layanan Las Stainless
              </MKTypography>
              <Grid container spacing={2}>
                {[
                  "Depok",
                  "Pamulang",
                  "BSD",
                  "Ciputat",
                  "Serpong",
                  "Bojongsari",
                  "Sawangan",
                  "Cinere",
                  "Lenteng Agung",
                  "Jagakarsa",
                ].map((area) => (
                  <Grid item xs={6} md={3} key={area}>
                    <MKBox bgColor="grey-100" borderRadius="md" p={1.5} textAlign="center">
                      <MKTypography variant="body2" fontWeight="bold">
                        {area}
                      </MKTypography>
                    </MKBox>
                  </Grid>
                ))}
              </Grid>
              <ProjectGallery
                title="Galeri Railing &amp; Konstruksi Stainless"
                subtitle="Contoh pengerjaan railing tangga, balkon, dan konstruksi logam dari workshop Pondok Petir."
                items={stainlessGallery}
              />

              <FaqSection title="Pertanyaan Umum Jasa Las Stainless" items={stainlessFaqs} />
            </Grid>

            <Grid item xs={12} lg={4}>
              <MKBox
                bgColor="info"
                borderRadius="lg"
                p={3}
                mb={3}
                sx={{ position: "sticky", top: 100 }}
              >
                <MKTypography variant="h5" color="white" mb={2} textAlign="center">
                  Konsultasi Gratis
                </MKTypography>
                <MKTypography variant="body2" color="white" mb={2} textAlign="center">
                  Hubungi kami untuk survey dan penawaran sesuai spesifikasi
                </MKTypography>
                <MKButton color="success" fullWidth size="large" onClick={handleWhatsApp}>
                  Chat WhatsApp
                </MKButton>
                <MKBox textAlign="center" mt={2}>
                  <MKTypography variant="h6" color="white">
                    081212154019
                  </MKTypography>
                </MKBox>
              </MKBox>

              <MKBox bgColor="white" borderRadius="lg" p={3} sx={{ border: "2px solid #e0e0e0" }}>
                <MKTypography variant="h6" mb={2}>
                  Jam Operasional
                </MKTypography>
                <MKTypography variant="body2" color="text">
                  Senin - Sabtu: 08.00 - 17.00 WIB
                  <br />
                  Minggu: 08.00 - 14.00 WIB
                </MKTypography>
              </MKBox>
            </Grid>
          </Grid>

          {/* CTA Section */}
          <MKBox bgColor="primary" borderRadius="lg" p={4} mt={6} textAlign="center">
            <MKTypography variant="h4" color="white" mb={2}>
              Upgrade Rumah dengan Stainless Steel Premium
            </MKTypography>
            <MKTypography variant="body1" color="white" mb={3}>
              Investasi jangka panjang untuk rumah Anda. Konsultasi gratis sekarang!
            </MKTypography>
            <MKButton color="success" size="large" onClick={handleWhatsApp}>
              Hubungi Kami Sekarang
            </MKButton>
          </MKBox>

          {/* Layanan Lainnya - Internal Links */}
          <MKBox py={4} mt={4}>
            <MKTypography variant="h3" mb={2}>Layanan Lainnya</MKTypography>
            <Grid container spacing={2}>
              <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-kanopi" color="info" variant="body2">Jasa Las Kanopi</MKTypography></Grid>
              <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-pagar" color="info" variant="body2">Jasa Las Pagar</MKTypography></Grid>
              <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-tralis" color="info" variant="body2">Jasa Las Tralis</MKTypography></Grid>
              <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-panggilan" color="info" variant="body2">Jasa Las Panggilan</MKTypography></Grid>
            </Grid>
          </MKBox>
        </Container>
      </Card>

      <MKBox mt={6}>
        <DefaultFooter content={footerRoutes} />
      </MKBox>

      <MKBox
        position="fixed"
        bottom="20px"
        right={{ xs: "20px", lg: "40px" }}
        zIndex="1000"
        sx={{ cursor: "pointer", borderRadius: "50%" }}
        onClick={handleWhatsApp}
      >
        <img
          src="/wa.png"
          alt="WhatsApp"
          width="60"
          height="60"
          loading="lazy"
          decoding="async"
          style={{ width: "60px", height: "60px" }}
        />
      </MKBox>
      </MKBox>
    </>
  );
}

export default LasStainless;
