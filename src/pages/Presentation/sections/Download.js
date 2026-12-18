/* eslint-disable prettier/prettier */
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import { trackWhatsAppClick, trackPhoneClick } from "utils/analytics";

function Download() {
  return (
    <MKBox
      component="section"
      py={{ xs: 7, md: 9 }}
      sx={{
        backgroundColor: "#141516",
        color: "#ffffff",
        position: "relative",
        overflow: "hidden",
        borderTop: "4px solid #A41D39",
      }}
    >
      {/* Subtle Architectural Blueprint Grid Lines */}
      <MKBox
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Grid container spacing={4} alignItems="center" justifyContent="space-between">
          <Grid item xs={12} md={7}>
            <MKTypography
              sx={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: 700,
                fontSize: "0.78rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#E34A66",
                mb: 1.5,
              }}
            >
              Mulai Konsultasi Proyek Anda
            </MKTypography>
            <MKTypography
              variant="h2"
              mb={1.5}
              sx={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 800,
                fontSize: { xs: "2.25rem", md: "3.1rem" },
                lineHeight: 1.06,
                letterSpacing: "0.03em",
                textTransform: "uppercase",
                color: "#ffffff",
              }}
            >
              Segera Hubungi Kami &amp; Jadwalkan Survei Lokasi
            </MKTypography>
            <MKTypography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.78)",
                fontSize: "0.98rem",
                maxWidth: 580,
              }}
            >
              Kirim perkiraan ukuran, foto area, serta model kanopi, pagar, tralis, atau railing
              yang Anda butuhkan untuk mendapatkan estimasi transparan dari workshop kami.
            </MKTypography>
          </Grid>

          <Grid item xs={12} md={5}>
            <MKBox
              display="flex"
              flexDirection={{ xs: "column", sm: "row" }}
              justifyContent={{ md: "flex-end" }}
              gap={2}
            >
              <MKBox
                component="a"
                href="https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20tentang%20jasa%20las"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("homepage_cta_band_wa")}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                  px: 3.5,
                  py: 1.75,
                  backgroundColor: "#A41D39",
                  color: "#ffffff",
                  borderRadius: "2.5px",
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "background-color 200ms ease, transform 200ms ease",
                  "&:hover": {
                    backgroundColor: "#C42032",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <span>Konsultasi WhatsApp</span>
                <span aria-hidden="true">→</span>
              </MKBox>

              <MKBox
                component="a"
                href="tel:081212154019"
                onClick={() => trackPhoneClick("homepage_cta_band_phone")}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  px: 3,
                  py: 1.75,
                  border: "1px solid rgba(255,255,255,0.35)",
                  color: "#ffffff",
                  borderRadius: "2.5px",
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "background-color 200ms ease, border-color 200ms ease",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.08)",
                    borderColor: "#ffffff",
                  },
                }}
              >
                0812-1215-4019
              </MKBox>
            </MKBox>
          </Grid>
        </Grid>
      </Container>
    </MKBox>
  );
}

export default Download;
