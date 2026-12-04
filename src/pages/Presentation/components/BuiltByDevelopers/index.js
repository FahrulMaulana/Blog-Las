import { Link } from "react-router-dom";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import workshopPhoto from "assets/images/las.webp";

function BuiltByDevelopers() {
  return (
    <MKBox component="section" py={{ xs: 7, md: 10 }} sx={{ backgroundColor: "#ffffff" }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 7 }} alignItems="center">
          {/* Left: Signature Hexagonal/Chevron Masked Workshop Photo (r-o.com style) */}
          <Grid item xs={12} md={6}>
            <MKBox position="relative" sx={{ maxWidth: 560, mx: "auto" }}>
              <MKBox
                sx={{
                  position: "relative",
                  clipPath: "polygon(0 9%, 50% 0%, 100% 9%, 100% 91%, 50% 100%, 0 91%)",
                  overflow: "hidden",
                  backgroundColor: "#141516",
                  aspectRatio: "16 / 10",
                }}
              >
                <MKBox
                  component="img"
                  src={workshopPhoto}
                  alt="Aktivitas pengelasan di Workshop Bengkel Las Indian Jaya Depok"
                  width="640"
                  height="400"
                  loading="lazy"
                  decoding="async"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 500ms ease",
                    "&:hover": { transform: "scale(1.04)" },
                  }}
                />
                <MKBox
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(20,21,22,0.08) 0%, rgba(20,21,22,0.45) 100%)",
                  }}
                />
              </MKBox>
              {/* Crimson architectural corner tag */}
              <MKBox
                sx={{
                  position: "absolute",
                  bottom: 18,
                  left: 16,
                  backgroundColor: "#A41D39",
                  color: "#ffffff",
                  px: 2,
                  py: 0.85,
                  borderRadius: "2.5px",
                  boxShadow: "0 10px 24px rgba(20,21,22,0.22)",
                }}
              >
                <MKTypography
                  component="span"
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 700,
                    fontSize: "0.72rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#ffffff",
                  }}
                >
                  Sejak 2010 · Pondok Petir, Depok
                </MKTypography>
              </MKBox>
            </MKBox>
          </Grid>

          {/* Right: Editorial Mission Copy */}
          <Grid item xs={12} md={6}>
            <MKTypography
              sx={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: 700,
                fontSize: "0.78rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#A41D39",
                mb: 1.5,
              }}
            >
              Workshop Konstruksi Besi
            </MKTypography>

            <MKTypography
              variant="h2"
              mb={2.5}
              sx={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 800,
                fontSize: { xs: "2.25rem", md: "3rem" },
                lineHeight: 1.05,
                letterSpacing: "0.03em",
                textTransform: "uppercase",
                color: "#141516",
              }}
            >
              Tentang Kami
            </MKTypography>

            <MKBox sx={{ width: 64, height: 3, backgroundColor: "#A41D39", mb: 3 }} />

            <MKTypography
              variant="body1"
              mb={3}
              sx={{
                color: "#494E57",
                fontSize: "0.98rem",
                lineHeight: 1.8,
              }}
            >
              Bengkel Las Indian Jaya adalah mitra terpercaya Anda dalam jasa las berkualitas yang
              telah berdiri selama lebih dari 15 tahun. Berlokasi di Jl. Bambu Kuning RT 006 RW 001,
              Pondok Petir, Bojongsari, Kota Depok, kami telah menjadi pilihan utama bagi masyarakat
              sekitar dalam memenuhi kebutuhan las, konstruksi, dan pembuatan produk berbahan dasar
              logam. Dengan pengalaman yang kami miliki, kami telah melayani lebih dari 2.000
              pelanggan dari berbagai kalangan, mulai dari individu hingga perusahaan. Kami
              menawarkan berbagai layanan, seperti pembuatan pagar, kanopi, teralis, tangga, hingga
              pekerjaan las khusus yang disesuaikan dengan kebutuhan Anda.
            </MKTypography>

            <MKBox display="flex" flexWrap="wrap" gap={3} alignItems="center">
              <MKBox
                component={Link}
                to="/blog/harga-jasa-las-terbaru-2026"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  color: "#A41D39",
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "gap 200ms ease",
                  "&:hover": { gap: 1.5, color: "#88142C" },
                }}
              >
                <span>Lihat Panduan Estimasi Biaya</span>
                <span aria-hidden="true">→</span>
              </MKBox>

              <MKBox
                component={Link}
                to="/blog"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  color: "#141516",
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  "&:hover": { color: "#A41D39" },
                }}
              >
                <span>Baca Artikel Las</span>
                <span aria-hidden="true">→</span>
              </MKBox>
            </MKBox>
          </Grid>
        </Grid>
      </Container>
    </MKBox>
  );
}

export default BuiltByDevelopers;
