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
import bgImage from "assets/images/teralis/teralis4.webp";
import teralis1 from "assets/images/teralis/teralis.webp";
import teralis2 from "assets/images/teralis/teralis2.webp";
import teralis3 from "assets/images/teralis/teralis3.webp";

const tralisGallery = [
  { src: teralis1, alt: "Tralis jendela minimalis besi nako Depok", caption: "Tralis Jendela Minimalis" },
  { src: teralis2, alt: "Pintu pengaman tralis kawat nyamuk Pamulang", caption: "Pintu Pengaman Tralis" },
  { src: teralis3, alt: "Tralis jendela motif klasik modern BSD", caption: "Tralis Motif Custom" },
  { src: bgImage, alt: "Pemasangan tralis jendela rumah Ciputat", caption: "Finishing Rapi & Presisi" },
];

const tralisFaqs = [
  {
    q: "Material besi apa yang umum dipakai untuk tralis jendela rumah?",
    a: "Tralis jendela umumnya dibuat dari besi nako (kotak padat 10–12 mm), besi strip, atau besi hollow kecil yang disesuaikan dengan jenis kusen kayu maupun aluminium.",
  },
  {
    q: "Apakah tralis bisa dipasang pada kusen aluminium tanpa merusak bingkai?",
    a: "Bisa. Saat survei lokasi kami memeriksa profil kusen aluminium, arah bukaan jendela, dan titik dudukan sekrup atau tembok agar tralis terpasang kuat tanpa menghalangi handle jendela.",
  },
  {
    q: "Apakah bisa memesan pintu pengaman tralis sekaligus kasa nyamuk?",
    a: "Bisa. Pintu dobel pengaman dengan kasa nyamuk baja/aluminium dapat dibuat custom mengikuti ukuran pintu utama atau pintu samping rumah Anda.",
  },
];

function LasTralis() {
  const handleWhatsApp = () => {
    trackWhatsAppClick("service_las_tralis");
    window.open(
      "https://wa.me/6281212154019?text=Halo, saya ingin konsultasi tentang jasa las tralis",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Jasa Las Tralis Jendela & Pintu Depok | Indian Jaya Las</title>
        <meta
          name="description"
          content="Jasa las tralis jendela & pintu di Depok, Pamulang, BSD. Tralis minimalis, motif, dan custom. Sesuaikan bukaan dan dudukan. Diskusikan survei. Telp 081212154019"
        />
        <meta
          name="keywords"
          content="jasa las tralis depok, tralis jendela, tralis pintu, tralis minimalis, harga tralis per meter"
        />
        <link rel="canonical" href="https://indianjayalas.com/las-tralis" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Jasa Las Tralis Jendela & Pintu Depok | Indian Jaya Las" />
        <meta
          property="og:description"
          content="Jasa las tralis jendela & pintu di Depok, Pamulang, BSD. Tralis minimalis, motif, dan custom sesuai bukaan serta dudukan."
        />
        <meta property="og:url" content="https://indianjayalas.com/las-tralis" />
        <meta property="og:image" content="https://indianjayalas.com/tralis-preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Jasa Las Tralis Jendela & Pintu Depok | Indian Jaya Las" />
        <meta
          property="twitter:description"
          content="Jasa las tralis jendela & pintu di Depok, Pamulang, BSD. Diskusikan motif, ketebalan besi, dan jadwal survei."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/tralis-preview.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Jasa Las Tralis",
            url: "https://indianjayalas.com/las-tralis",
            description:
              "Jasa pembuatan dan pemasangan tralis jendela serta pintu pengaman di Depok dan Tangerang Selatan dengan motif dan ukuran custom.",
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
        { name: "Las Tralis", path: "/las-tralis", url: "https://indianjayalas.com/las-tralis" },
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
              Jasa Las Tralis Jendela & Pintu Depok
            </MKTypography>
            <MKTypography
              variant="h6"
              color="white"
              textAlign="center"
              px={{ xs: 6, lg: 12 }}
              mt={2}
            >
              Sesuaikan Motif, Dudukan, dan Akses Bukaan - Rencana Survei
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
                Tralis Berkualitas untuk Keamanan Rumah
              </MKTypography>

              <MKTypography variant="body1" mb={2}>
                Tralis atau terali besi adalah pengaman jendela dan pintu yang wajib dimiliki setiap
                rumah. <strong>Indian Jaya Las</strong> menyediakan berbagai desain tralis, dari
                yang minimalis hingga motif artistik untuk melengkapi keamanan dan estetika rumah
                Anda.
              </MKTypography>

              <MKTypography variant="body1" color="text" mb={2}>
                Dengan material berkualitas dan pemasangan profesional, tralis kami menjamin
                kebutuhan pengaman bukaan dengan desain yang disesuaikan rumah Anda.
              </MKTypography>

              <MKTypography variant="h3" mt={4} mb={2}>Ukur Bukaan dan Rencanakan Akses</MKTypography>
              <MKTypography variant="body1" color="text" mb={2}>Kirim ukuran lebar × tinggi tiap jendela atau pintu dan foto kusennya. Bahas ukuran batang, ketebalan, jarak motif, titik pengikat, dan finishing. Jangan menutup satu-satunya jalur evakuasi; tanyakan opsi bukaan yang dapat dioperasikan dari dalam.</MKTypography>
              <MKTypography variant="body1" color="text" mb={3}>
                Untuk kebutuhan terkait, lihat <Link to="/las-pagar">pagar rumah</Link>.
                Workshop berada di Pondok Petir, Bojongsari. Bahas lokasi dan akses melalui halaman{" "}
                <Link to="/jasa-las-depok">layanan Depok</Link> atau{" "}
                <Link to="/jasa-las-pamulang">layanan Pamulang</Link>; jadwal survei dikonfirmasi terlebih dahulu.
              </MKTypography>

              <MKTypography variant="h3" mt={4} mb={2}>
                Jenis Tralis yang Kami Tawarkan
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3 }}>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    <strong>Tralis Minimalis</strong> - Sederhana, modern, cocok untuk rumah
                    minimalis
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    <strong>Tralis Motif</strong> - Artistik dan dekoratif dengan berbagai pola
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    <strong>Tralis Jendela</strong> - Standar keamanan tinggi untuk semua jenis
                    jendela
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    <strong>Tralis Pintu</strong> - Pengaman pintu utama dan pintu belakang
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    <strong>Tralis Custom</strong> - Desain sesuai keinginan Anda
                  </MKTypography>
                </li>
              </MKBox>

              <MKTypography variant="h3" mt={4} mb={2}>
                Keunggulan Layanan Kami
              </MKTypography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MKBox bgColor="success" color="white" borderRadius="md" p={2} mb={2}>
                    <MKTypography variant="h6" color="white" mb={1}>
                      Dudukan dan Pengikat
                    </MKTypography>
                    <MKTypography variant="body2" color="white">
                      Material kuat dan pemasangan kokoh
                    </MKTypography>
                  </MKBox>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MKBox bgColor="info" color="white" borderRadius="md" p={2} mb={2}>
                    <MKTypography variant="h6" color="white" mb={1}>
                      🎨 Desain Custom
                    </MKTypography>
                    <MKTypography variant="body2" color="white">
                      Sesuaikan dengan gaya rumah Anda
                    </MKTypography>
                  </MKBox>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MKBox bgColor="warning" color="white" borderRadius="md" p={2} mb={2}>
                    <MKTypography variant="h6" color="white" mb={1}>
                      Rencana Pemasangan
                    </MKTypography>
                    <MKTypography variant="body2" color="white">
                      Tim profesional berpengalaman
                    </MKTypography>
                  </MKBox>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MKBox bgColor="error" color="white" borderRadius="md" p={2} mb={2}>
                    <MKTypography variant="h6" color="white" mb={1}>
                      Rincian Spesifikasi
                    </MKTypography>
                    <MKTypography variant="body2" color="white">
                      Bandingkan material, ketebalan, dan finishing yang sama
                    </MKTypography>
                  </MKBox>
                </Grid>
              </Grid>

              <MKTypography variant="h3" mt={4} mb={2}>
                Estimasi Harga Tralis — Konfirmasi Satuan dan Spesifikasi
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
                        Jenis Tralis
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
                      <MKTypography variant="body2">Tralis Minimalis</MKTypography>
                    </td>
                    <td>
                      <MKTypography variant="body2">Rp 180.000 - Rp 250.000</MKTypography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <MKTypography variant="body2">Tralis Motif</MKTypography>
                    </td>
                    <td>
                      <MKTypography variant="body2">Rp 250.000 - Rp 400.000</MKTypography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <MKTypography variant="body2">Tralis Custom Eksklusif</MKTypography>
                    </td>
                    <td>
                      <MKTypography variant="body2">Rp 400.000 - Rp 600.000</MKTypography>
                    </td>
                  </tr>
                </tbody>
              </MKBox>

              <MKTypography variant="body2" color="text" mt={2} fontStyle="italic">
                *Kisaran ini untuk anggaran awal, bukan penawaran final. Konfirmasikan satuan
                m panjang atau m² bidang, ukuran tiap bukaan, ketebalan batang, kerapatan motif,
                dudukan, finishing, serta pemasangan. Biaya ditentukan oleh spesifikasi dan survei.
              </MKTypography>

              <MKTypography variant="h3" mt={4} mb={2}>
                Cara Pesan Tralis Custom
              </MKTypography>
              <MKBox component="ol" sx={{ pl: 3 }}>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Hubungi kami via WhatsApp di <strong>081212154019</strong>
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Konsultasikan kebutuhan dan desain yang diinginkan
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Sepakati jadwal, biaya, dan kebutuhan survei lokasi
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Dapatkan estimasi harga dan waktu pengerjaan
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Pengerjaan dan pemasangan oleh teknisi ahli
                  </MKTypography>
                </li>
                <li>
                  <MKTypography variant="body1" mb={1}>
                    Selesai dan siap digunakan
                  </MKTypography>
                </li>
              </MKBox>

              <MKTypography variant="h3" mt={4} mb={2}>
                Area Layanan Tralis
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
                title="Galeri Hasil Pembuatan Tralis"
                subtitle="Contoh tralis jendela minimalis, motif custom, dan pintu pengaman rumah."
                items={tralisGallery}
              />

              <FaqSection title="Pertanyaan Umum Jasa Las Tralis" items={tralisFaqs} />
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
              Butuh Tralis untuk Keamanan Rumah?
            </MKTypography>
            <MKTypography variant="body1" color="white" mb={3}>
              Kirim ukuran dan foto lokasi untuk membahas penawaran serta jadwal survei.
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
              <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-stainless" color="info" variant="body2">Jasa Las Stainless</MKTypography></Grid>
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

export default LasTralis;
