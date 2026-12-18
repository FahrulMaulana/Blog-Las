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

import tangga1 from "assets/images/tangga/tangga1.webp";
import tangga2 from "assets/images/tangga/tangga2.webp";
import tangga3 from "assets/images/tangga/tangga3.webp";
import tangga4 from "assets/images/tangga/tangga4.webp";

const galleryItems = [
  { src: tangga1, alt: "Pembuatan tangga besi minimalis dan railing Depok", caption: "Tangga Besi Minimalis" },
  { src: tangga2, alt: "Railing tangga besi hollow pegangan kayu Pamulang", caption: "Railing Tangga Modern" },
  { src: tangga3, alt: "Konstruksi tangga putar dan tangga rebah BSD", caption: "Tangga Putar & Rebah" },
  { src: tangga4, alt: "Railing balkon lantai 2 minimalis Ciputat", caption: "Railing Balkon Lantai 2" },
];

const faqs = [
  {
    q: "Bagaimana satuan hitung untuk railing tangga dan railing balkon?",
    a: "Railing tangga dan railing balkon umumnya dihitung per meter lari (m¹) mengikuti panjang pegangan (handrail) dengan tinggi standar 90–100 cm. Untuk tangga besi utuh (tangga putar atau tangga rebah), perhitungan mengikuti tinggi lantai-ke-lantai serta spesifikasi rangka UNP/WF atau hollow.",
  },
  {
    q: "Material apa yang paling cocok untuk railing tangga rumah 2 lantai?",
    a: "Pilihan populer adalah besi hollow galvanis (tampilan industrial/minimalis hitam doff), kombinasi hollow + pegangan kayu kamper/merbau, atau stainless steel grade 201/304. Pemilihan disesuaikan dengan gaya interior dan anggaran.",
  },
  {
    q: "Apakah bisa membuat tangga putar hemat tempat untuk akses dak atau jemuran?",
    a: "Bisa. Tangga putar membutuhkan diameter ruang sekitar 120–150 cm sehingga ideal untuk akses dak toren air, rooftop, atau area jemur belakang rumah. Ukuran pasti diverifikasi saat survei.",
  },
];

function LasRailingTangga() {
  const canonical = "https://indianjayalas.com/las-railing-tangga";

  const handleWhatsApp = () => {
    trackWhatsAppClick("service_las_railing_tangga");
    window.open(
      "https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20pembuatan%20tangga%20besi%20atau%20railing%20tangga",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Jasa Tangga Besi, Tangga Putar &amp; Railing Balkon Depok, Tangsel | Indian Jaya</title>
        <meta
          name="description"
          content="Jasa pembuatan tangga besi rebah, tangga putar hemat ruang, railing tangga & railing balkon minimalis atau stainless di Depok, Pamulang, BSD & Ciputat. WA 081212154019."
        />
        <meta
          name="keywords"
          content="jasa buat tangga besi depok, harga railing tangga per meter, tangga putar besi, railing balkon minimalis, bengkel las tangga tangsel"
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta
          property="og:title"
          content="Jasa Tangga Besi, Tangga Putar & Railing Balkon Depok | Indian Jaya"
        />
        <meta
          property="og:description"
          content="Pembuatan tangga besi rebah, tangga putar, railing tangga, dan railing balkon minimalis atau stainless untuk rumah & ruko."
        />
        <meta property="og:image" content="https://indianjayalas.com/stainless-preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:title"
          content="Jasa Tangga Besi, Tangga Putar & Railing Balkon | Indian Jaya"
        />
        <meta
          property="twitter:description"
          content="Tangga besi minimalis, tangga putar, railing tangga, dan railing balkon custom di Depok & Tangerang Selatan."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/stainless-preview.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Jasa Pembuatan Tangga Besi & Railing Balkon",
            url: canonical,
            description:
              "Jasa fabrikasi dan pemasangan tangga besi rebah, tangga putar, railing tangga, dan railing balkon minimalis maupun stainless di Depok dan Tangerang Selatan.",
            areaServed: ["Depok", "Pamulang", "BSD", "Ciputat", "Serpong", "Sawangan", "Cinere", "Jakarta Selatan"],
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
          { name: "Tangga & Railing", route: "/las-railing-tangga" },
          { name: "Kusen Aluminium", route: "/kusen-aluminium" },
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
            { name: "Tangga & Railing", path: "/las-railing-tangga", url: canonical },
          ]}
        />

        <MKBox
          minHeight="48vh"
          width="100%"
          sx={{
            backgroundImage: `linear-gradient(135deg, rgba(20, 21, 22, 0.84) 0%, rgba(164, 29, 57, 0.5) 100%), url(${tangga1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderBottom: "4px solid #A41D39",
            display: "grid",
            placeItems: "center",
            py: 6,
          }}
        >
          <Container>
            <Grid container item xs={12} lg={9} justifyContent="center" mx="auto" textAlign="center">
              <MKTypography variant="h1" color="white" mb={2}>
                Jasa Pembuatan Tangga Besi, Tangga Putar &amp; Railing Balkon
              </MKTypography>
              <MKTypography variant="h6" color="white" opacity={0.9} mb={3}>
                Konstruksi Kokoh, Presisi Kemiringan Anak Tangga &amp; Finishing Rapi untuk Rumah
                2 Lantai, Kost, dan Ruko di Depok &amp; Tangerang Selatan
              </MKTypography>
              <MKButton color="success" size="large" onClick={handleWhatsApp}>
                Konsultasi Tangga &amp; Railing via WhatsApp
              </MKButton>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 3 }, mt: -6, mb: 4 }}>
          <Container>
            <Grid container spacing={4} sx={{ py: 3 }}>
              <Grid item xs={12} lg={8}>
                <MKTypography variant="h2" mb={2}>
                  Pilihan Model Tangga Besi &amp; Railing
                </MKTypography>
                <MKTypography variant="body1" color="text" mb={3}>
                  Indian Jaya Las mengerjakan konstruksi tangga besi dan pengaman railing custom
                  dari workshop Pondok Petir, Bojongsari, Depok. Setiap desain memperhatikan tinggi
                  kenaikan anak tangga yang nyaman, kekuatan dudukan plat angkur, serta keamanan
                  pegangan untuk anak-anak maupun lansia.
                </MKTypography>

                <MKBox component="ul" sx={{ pl: 3, mb: 3 }}>
                  <li>
                    <MKTypography variant="body1" color="text" mb={1}>
                      <strong>Tangga Besi Rebah / Industrial:</strong> Rangka kanal UNP, besi WF,
                      atau hollow tebal dengan pijakan plat bordes atau papan kayu.
                    </MKTypography>
                  </li>
                  <li>
                    <MKTypography variant="body1" color="text" mb={1}>
                      <strong>Tangga Putar Hemat Ruang:</strong> Ideal untuk akses dak toren,
                      rooftop, atau lantai mezanin di lahan terbatas.
                    </MKTypography>
                  </li>
                  <li>
                    <MKTypography variant="body1" color="text" mb={1}>
                      <strong>Railing Tangga &amp; Balkon Minimalis:</strong> Besi hollow galvanis
                      garis vertikal/horizontal, pegangan besi atau kombinasi handrail kayu.
                    </MKTypography>
                  </li>
                  <li>
                    <MKTypography variant="body1" color="text" mb={1}>
                      <strong>Railing Stainless Steel (Grade 201 &amp; 304):</strong> Tampilan modern
                      bersih untuk balkon outdoor maupun tangga utama. Pelajari{" "}
                      <Link to="/blog/perbedaan-stainless-201-dan-304-untuk-pagar-railing">
                        perbedaan stainless 201 vs 304
                      </Link>
                      .
                    </MKTypography>
                  </li>
                </MKBox>

                <MKTypography variant="h3" mt={4} mb={2}>
                  Kisaran Estimasi Railing &amp; Tangga Besi
                </MKTypography>
                <MKBox sx={{ overflowX: "auto", mb: 2 }}>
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
                        <th>Jenis Pekerjaan</th>
                        <th>Kisaran Estimasi</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Railing Tangga / Balkon Besi Hollow Minimalis</td>
                        <td>Rp 350.000 – Rp 550.000 / meter lari</td>
                      </tr>
                      <tr>
                        <td>Railing Tangga Kombinasi Handrail Kayu / Kaca</td>
                        <td>Rp 550.000 – Rp 900.000 / meter lari</td>
                      </tr>
                      <tr>
                        <td>Railing Stainless Steel (Grade 201 / 304)</td>
                        <td>Rp 650.000 – Rp 1.150.000 / meter lari</td>
                      </tr>
                      <tr>
                        <td>Tangga Putar Besi (tinggi standar 3 m)</td>
                        <td>Mulai Rp 3.800.000 / unit (sesuai diameter)</td>
                      </tr>
                      <tr>
                        <td>Tangga Rebah Besi UNP / Hollow Custom</td>
                        <td>Dikonfirmasi setelah survei &amp; tinggi lantai</td>
                      </tr>
                    </tbody>
                  </MKBox>
                </MKBox>
                <MKTypography variant="body2" color="text" fontStyle="italic" mb={3}>
                  *Kisaran untuk anggaran awal. Harga final mengikuti panjang aktual, ketebalan
                  profil besi, jenis pijakan, dan lokasi pemasangan di{" "}
                  <Link to="/jasa-las-depok">Depok</Link>, <Link to="/jasa-las-pamulang">Pamulang</Link>,{" "}
                  <Link to="/jasa-las-bsd">BSD</Link>, atau area sekitarnya.
                </MKTypography>

                <ProjectGallery
                  title="Galeri Tangga Besi &amp; Railing"
                  subtitle="Contoh konstruksi tangga dan railing hasil pengerjaan bengkel las Indian Jaya."
                  items={galleryItems}
                />

                <FaqSection title="Pertanyaan Umum Tangga &amp; Railing" items={faqs} />
              </Grid>

              <Grid item xs={12} lg={4}>
                <MKBox bgColor="info" borderRadius="lg" p={3} mb={3} sx={{ position: "sticky", top: 100 }}>
                  <MKTypography variant="h5" color="white" mb={2} textAlign="center">
                    Konsultasi &amp; Survei
                  </MKTypography>
                  <MKTypography variant="body2" color="white" mb={2} textAlign="center">
                    Kirim foto area tangga/balkon dan tinggi lantai ke lantai untuk estimasi cepat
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
              </Grid>
            </Grid>

            <MKBox py={3} mt={2}>
              <MKTypography variant="h3" mb={2}>Layanan Terkait</MKTypography>
              <Grid container spacing={2}>
                <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-stainless" color="info" variant="body2">Jasa Las Stainless</MKTypography></Grid>
                <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-kanopi" color="info" variant="body2">Jasa Las Kanopi</MKTypography></Grid>
                <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-pagar" color="info" variant="body2">Jasa Las Pagar</MKTypography></Grid>
                <Grid item xs={6} md={3}><MKTypography component={Link} to="/kusen-aluminium" color="info" variant="body2">Kusen Aluminium</MKTypography></Grid>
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
          <img src="/wa.png" alt="WhatsApp Indian Jaya Las" width="60" height="60" loading="lazy" decoding="async" style={{ width: "60px", height: "60px" }} />
        </MKBox>
      </MKBox>
    </>
  );
}

export default LasRailingTangga;
