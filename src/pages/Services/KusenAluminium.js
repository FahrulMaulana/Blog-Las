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

import kusen1 from "assets/images/kusen/kusen1.webp";
import kusen2 from "assets/images/kusen/kusen2.webp";
import kusen3 from "assets/images/kusen/kusen3.webp";
import kusen4 from "assets/images/kusen/kusen4.webp";

const galleryItems = [
  { src: kusen1, alt: "Pemasangan kusen jendela aluminium rumah minimalis Depok", caption: "Kusen Jendela Aluminium" },
  { src: kusen2, alt: "Pintu kaca rangka aluminium untuk rumah dan ruko Pamulang", caption: "Pintu Kaca Aluminium" },
  { src: kusen3, alt: "Jendela casement dan sliding aluminium modern BSD", caption: "Jendela Casement & Sliding" },
  { src: kusen4, alt: "Partisi kaca dan kusen aluminium rapi Ciputat", caption: "Partisi & Kusen Custom" },
];

const faqs = [
  {
    q: "Apa keunggulan kusen aluminium dibanding kusen kayu untuk rumah di Depok & Tangsel?",
    a: "Kusen aluminium tahan rayap, tidak memuai atau menyusut akibat perubahan cuaca lembap, mudah dibersihkan, dan tersedia dalam pilihan warna modern seperti putih, hitam, cokelat, maupun motif urat kayu.",
  },
  {
    q: "Ukuran profil kusen aluminium apa yang umum dipakai?",
    a: "Umumnya tersedia profil 3 inch (ekonomis untuk jendela standar) dan 4 inch (lebih tebal dan kokoh untuk pintu utama, bukaan besar, atau partisi ruko). Merk profil seperti Dacon, Inkalum, atau Alexindo dapat didiskusikan sesuai anggaran.",
  },
  {
    q: "Apakah bisa pasang kusen aluminium sekaligus tralis jendela dan pintu kasa nyamuk?",
    a: "Bisa. Pemesanan serentak membantu memastikan dudukan tralis tidak mengganggu handle atau engsel jendela aluminium, dengan warna frame yang serasi.",
  },
];

function KusenAluminium() {
  const canonical = "https://indianjayalas.com/kusen-aluminium";

  const handleWhatsApp = () => {
    trackWhatsAppClick("service_kusen_aluminium");
    window.open(
      "https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20pembuatan%20kusen%20atau%20pintu%20aluminium",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Jasa Pasang Kusen Aluminium, Pintu &amp; Jendela Depok, Tangsel | Indian Jaya</title>
        <meta
          name="description"
          content="Jasa pembuatan & pemasangan kusen aluminium 3/4 inch, jendela casement/sliding, pintu kaca aluminium, dan partisi ruko di Depok, Pamulang, BSD & Ciputat. WA 081212154019."
        />
        <meta
          name="keywords"
          content="kusen aluminium depok, harga kusen aluminium per meter, pintu kaca aluminium pamulang, jendela casement aluminium bsd, pasang kusen aluminium tangsel"
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta
          property="og:title"
          content="Jasa Pasang Kusen Aluminium, Pintu & Jendela Depok | Indian Jaya"
        />
        <meta
          property="og:description"
          content="Kusen aluminium anti rayap, jendela casement & sliding, pintu kaca, dan partisi untuk rumah serta ruko di Depok & Tangerang Selatan."
        />
        <meta property="og:image" content="https://indianjayalas.com/stainless-preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:title"
          content="Jasa Pasang Kusen Aluminium Depok & Tangsel | Indian Jaya"
        />
        <meta
          property="twitter:description"
          content="Pembuatan dan pemasangan kusen pintu, jendela aluminium, dan partisi kaca custom di Depok & Tangsel."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/stainless-preview.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Jasa Pasang Kusen & Pintu Aluminium",
            url: canonical,
            description:
              "Jasa pembuatan dan pemasangan kusen aluminium, jendela casement/sliding, pintu kaca, dan partisi aluminium untuk rumah serta ruko di Depok dan Tangerang Selatan.",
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
            { name: "Kusen Aluminium", path: "/kusen-aluminium", url: canonical },
          ]}
        />

        <MKBox
          minHeight="48vh"
          width="100%"
          sx={{
            backgroundImage: `linear-gradient(135deg, rgba(20, 21, 22, 0.84) 0%, rgba(164, 29, 57, 0.5) 100%), url(${kusen1})`,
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
                Jasa Pasang Kusen, Pintu &amp; Jendela Aluminium Depok &amp; Tangsel
              </MKTypography>
              <MKTypography variant="h6" color="white" opacity={0.9} mb={3}>
                Anti Rayap, Rapi, Presisi &amp; Tahan Cuaca — Melayani Penggantian Kusen Kayu,
                Jendela Casement/Sliding, Pintu Kaca, dan Partisi Ruko
              </MKTypography>
              <MKButton color="success" size="large" onClick={handleWhatsApp}>
                Konsultasi Kusen Aluminium via WhatsApp
              </MKButton>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 3 }, mt: -6, mb: 4 }}>
          <Container>
            <Grid container spacing={4} sx={{ py: 3 }}>
              <Grid item xs={12} lg={8}>
                <MKTypography variant="h2" mb={2}>
                  Layanan Fabrikasi &amp; Pemasangan Aluminium
                </MKTypography>
                <MKTypography variant="body1" color="text" mb={3}>
                  Selain pengerjaan las besi dan stainless, workshop Indian Jaya di Pondok Petir,
                  Bojongsari juga melayani pembuatan dan pemasangan kusen pintu serta jendela
                  aluminium untuk renovasi rumah maupun bangunan baru.
                </MKTypography>

                <MKBox component="ul" sx={{ pl: 3, mb: 3 }}>
                  <li>
                    <MKTypography variant="body1" color="text" mb={1}>
                      <strong>Kusen Aluminium 3 Inch &amp; 4 Inch:</strong> Warna putih, hitam
                      powder coating, cokelat, silver, atau motif serat kayu.
                    </MKTypography>
                  </li>
                  <li>
                    <MKTypography variant="body1" color="text" mb={1}>
                      <strong>Jendela Casement (Jungkit/Swing) &amp; Jendela Sliding:</strong>{" "}
                      Dilengkapi karet kedap, kaca bening/riben 5 mm, serta handle pengunci rapat.
                    </MKTypography>
                  </li>
                  <li>
                    <MKTypography variant="body1" color="text" mb={1}>
                      <strong>Pintu Swing, Pintu Lipat &amp; Partisi Kaca Ruko:</strong> Cocok untuk
                      area kantor, kafe, toko, dan sekat ruang keluarga.
                    </MKTypography>
                  </li>
                  <li>
                    <MKTypography variant="body1" color="text" mb={1}>
                      <strong>Integrasi dengan Tralis Pengaman:</strong> Dapat dipadukan langsung
                      dengan <Link to="/las-tralis">tralis jendela &amp; pintu pengaman</Link> dalam
                      satu kali pengukuran survei.
                    </MKTypography>
                  </li>
                </MKBox>

                <MKTypography variant="h3" mt={4} mb={2}>
                  Kisaran Estimasi Kusen &amp; Daun Aluminium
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
                        <th>Item Pekerjaan</th>
                        <th>Kisaran Estimasi Awal</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Kusen Aluminium 3 inch (standar)</td>
                        <td>Rp 85.000 – Rp 120.000 / meter lari</td>
                      </tr>
                      <tr>
                        <td>Kusen Aluminium 4 inch (tebal / merk premium)</td>
                        <td>Rp 115.000 – Rp 165.000 / meter lari</td>
                      </tr>
                      <tr>
                        <td>Daun Jendela Casement / Sliding + Kaca 5 mm</td>
                        <td>Rp 650.000 – Rp 950.000 / daun</td>
                      </tr>
                      <tr>
                        <td>Pintu Swing Aluminium + Kaca / Spandrel</td>
                        <td>Rp 1.600.000 – Rp 2.500.000 / unit</td>
                      </tr>
                    </tbody>
                  </MKBox>
                </MKBox>
                <MKTypography variant="body2" color="text" fontStyle="italic" mb={3}>
                  *Kisaran awal dapat berubah mengikuti merk profil aluminium, jenis kaca, aksesoris
                  kunci/engsel, serta kondisi bukaan dinding di{" "}
                  <Link to="/jasa-las-depok">Depok</Link>, <Link to="/jasa-las-pamulang">Pamulang</Link>,{" "}
                  <Link to="/jasa-las-bsd">BSD</Link>, dan sekitarnya.
                </MKTypography>

                <ProjectGallery
                  title="Galeri Pemasangan Kusen &amp; Jendela Aluminium"
                  subtitle="Hasil pengerjaan kusen pintu, jendela, dan partisi aluminium oleh tim Indian Jaya."
                  items={galleryItems}
                />

                <FaqSection title="Pertanyaan Umum Kusen Aluminium" items={faqs} />
              </Grid>

              <Grid item xs={12} lg={4}>
                <MKBox bgColor="info" borderRadius="lg" p={3} mb={3} sx={{ position: "sticky", top: 100 }}>
                  <MKTypography variant="h5" color="white" mb={2} textAlign="center">
                    Jadwalkan Pengukuran
                  </MKTypography>
                  <MKTypography variant="body2" color="white" mb={2} textAlign="center">
                    Kirim jumlah bukaan pintu/jendela dan foto lokasi untuk estimasi kusen aluminium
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
                <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-tralis" color="info" variant="body2">Jasa Las Tralis</MKTypography></Grid>
                <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-kanopi" color="info" variant="body2">Jasa Las Kanopi</MKTypography></Grid>
                <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-pagar" color="info" variant="body2">Jasa Las Pagar</MKTypography></Grid>
                <Grid item xs={6} md={3}><MKTypography component={Link} to="/las-railing-tangga" color="info" variant="body2">Tangga &amp; Railing</MKTypography></Grid>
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

export default KusenAluminium;
