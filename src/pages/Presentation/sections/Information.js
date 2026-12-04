import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import StraightenIcon from "@mui/icons-material/Straighten";
import ConstructionIcon from "@mui/icons-material/Construction";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

const pillars = [
  {
    icon: <StraightenIcon sx={{ fontSize: "1.65rem", color: "#ffffff" }} />,
    title: "Free Survey",
    lead: "Pengukuran presisi langsung di lokasi.",
    description:
      "Gratis untuk survei menuju lokasi konsumen dalam mengukur area, cek dudukan, dan memastikan spesifikasi produk yang dipesan.",
  },
  {
    icon: <ConstructionIcon sx={{ fontSize: "1.65rem", color: "#ffffff" }} />,
    title: "Free Pemasangan",
    lead: "Instalasi rapi oleh tim workshop.",
    description:
      "Gratis jasa pemasangan produk yang telah dipesan oleh konsumen hingga terpasang kokoh dan siap digunakan.",
  },
  {
    icon: <LocalShippingOutlinedIcon sx={{ fontSize: "1.65rem", color: "#ffffff" }} />,
    title: "Free Ongkir",
    lead: "Armada pengiriman langsung ke proyek.",
    description:
      "Gratis untuk jasa pengiriman area Jabodetabek untuk menjaga keamanan material dari workshop sampai lokasi pemasangan.",
  },
  {
    icon: <ArchitectureIcon sx={{ fontSize: "1.65rem", color: "#ffffff" }} />,
    title: "Free Gambar Kerja",
    lead: "Visualisasi desain sebelum fabrikasi.",
    description:
      "Gratis untuk biaya gambar kerja sebagai gambaran model, dimensi, dan kesepakatan spesifikasi untuk konsumen.",
  },
];

function Information() {
  return (
    <MKBox
      component="section"
      py={{ xs: 7, md: 10 }}
      sx={{
        backgroundColor: "#ffffff",
        borderTop: "1px solid #D6D9DE",
      }}
    >
      <Container maxWidth="lg">
        {/* r-o.com "Our Values" Header with Inline Crimson Rule */}
        <MKBox
          display="flex"
          flexDirection={{ xs: "column", md: "row" }}
          alignItems={{ xs: "flex-start", md: "center" }}
          gap={{ xs: 1.5, md: 4 }}
          mb={3}
        >
          <MKTypography
            variant="h2"
            sx={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 800,
              fontSize: { xs: "2.2rem", md: "3rem" },
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "#545860",
              whiteSpace: { xs: "normal", md: "nowrap" },
              lineHeight: 1,
            }}
          >
            Keunggulan Kami
          </MKTypography>
          <MKBox
            sx={{
              flexGrow: 1,
              width: { xs: "100%", md: "auto" },
              height: "2px",
              backgroundColor: "#A41D39",
            }}
          />
        </MKBox>

        <MKTypography
          variant="body1"
          mb={{ xs: 5, md: 6 }}
          sx={{
            maxWidth: 740,
            color: "#494E57",
            fontSize: "0.98rem",
            lineHeight: 1.75,
          }}
        >
          Standar kerja Indian Jaya Las berfokus pada ketepatan ukuran, kejujuran spesifikasi
          material, dan transparansi biaya sejak tahap konsultasi awal hingga serah terima di
          lapangan.
        </MKTypography>

        {/* 4-Pillar Values Grid */}
        <Grid container spacing={{ xs: 4, md: 4 }}>
          {pillars.map((item) => (
            <Grid item xs={12} sm={6} lg={3} key={item.title}>
              <MKBox
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                {/* Circular Crimson Icon Badge (r-o.com Values motif) */}
                <MKBox
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    backgroundColor: "#A41D39",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2.5,
                    boxShadow: "0 8px 20px rgba(164, 29, 57, 0.22)",
                  }}
                >
                  {item.icon}
                </MKBox>

                <MKTypography
                  variant="h3"
                  mb={1}
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 700,
                    fontSize: "1.12rem",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#A41D39",
                  }}
                >
                  {item.title}
                </MKTypography>

                <MKTypography
                  variant="body2"
                  mb={1}
                  sx={{
                    fontWeight: 700,
                    color: "#141516",
                    fontSize: "0.92rem",
                    lineHeight: 1.5,
                  }}
                >
                  {item.lead}
                </MKTypography>

                <MKTypography
                  variant="body2"
                  sx={{
                    color: "#545860",
                    fontSize: "0.9rem",
                    lineHeight: 1.7,
                  }}
                >
                  {item.description}
                </MKTypography>
              </MKBox>
            </Grid>
          ))}
        </Grid>
      </Container>
    </MKBox>
  );
}

export default Information;
