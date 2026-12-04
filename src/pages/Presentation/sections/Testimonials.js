import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import StarIcon from "@mui/icons-material/Star";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

const testimonials = [
  {
    name: "Ujang Suryana",
    initials: "US",
    role: "Pemilik Rumah",
    project: "Pagar Besi Minimalis",
    date: "1 minggu yang lalu",
    review:
      "Bengkel Las Indian Jaya selalu memberikan hasil yang memuaskan. Saya sering memesan berbagai produk las dari mereka, dan setiap kali hasilnya selalu bagus. Terakhir, saya memesan pagar dan sangat puas dengan kekokohan serta desainnya. Harganya juga terjangkau untuk kualitas yang diberikan. Sangat merekomendasikan bengkel ini!",
    rating: 5,
  },
  {
    name: "Bagus Subakir",
    initials: "BS",
    role: "Kontraktor",
    project: "Teralis Jendela & Pintu",
    date: "1 bulan yang lalu",
    review:
      "Sudah lebih dari 15 tahun Bengkel Las Indian Jaya ada di sekitar sini, dan saya sudah sering memesan berbagai produk las dari mereka. Teralis yang saya pesan terakhir ini sangat kuat dan desainnya elegan. Harganya juga terjangkau untuk kualitas yang diberikan. Saya tidak ragu merekomendasikan mereka ke teman-teman saya!",
    rating: 5,
  },
  {
    name: "Rahmat Hidayat",
    initials: "RH",
    role: "Pengusaha",
    project: "Kanopi Garasi",
    date: "1 minggu yang lalu",
    review:
      "Layanan dari Indian Jaya benar-benar luar biasa! Saya membuat kanopi untuk garasi, dan hasilnya lebih dari ekspektasi. Timnya sangat profesional, ramah, dan detail dalam pekerjaannya. Saya sudah menjadi pelanggan setia selama bertahun-tahun, dan mereka selalu konsisten memberikan hasil terbaik. Terima kasih, Indian Jaya!",
    rating: 5,
  },
  {
    name: "Agus Setiawan",
    initials: "AS",
    role: "Developer Property",
    project: "Pagar Proyek Perumahan",
    date: "3 minggu yang lalu",
    review:
      "Saya sangat puas dengan hasil kerja Bengkel Las Indian Jaya. Saya memesan pagar untuk rumah, dan hasilnya sangat rapi serta kokoh. Proses pengerjaannya juga cepat, dan mereka sangat komunikatif dalam menyesuaikan desain sesuai keinginan saya. Lokasinya strategis di Pondok Petir, jadi mudah diakses. Highly recommended!",
    rating: 5,
  },
];

function Testimonials() {
  return (
    <MKBox
      component="section"
      py={{ xs: 7, md: 10 }}
      sx={{ backgroundColor: "#ffffff" }}
    >
      <Container maxWidth="lg">
        {/* r-o.com Editorial Header */}
        <MKBox
          display="flex"
          flexDirection={{ xs: "column", md: "row" }}
          alignItems={{ xs: "flex-start", md: "center" }}
          gap={{ xs: 1.5, md: 4 }}
          mb={2.5}
        >
          <MKTypography
            variant="h2"
            sx={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 800,
              fontSize: { xs: "2.2rem", md: "3rem" },
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "#141516",
              whiteSpace: { xs: "normal", md: "nowrap" },
              lineHeight: 1,
            }}
          >
            Apa Kata Mereka?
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
          mb={5}
          sx={{ color: "#545860", maxWidth: 680, fontSize: "0.98rem" }}
        >
          Selama pengalaman lebih dari 15 tahun kami telah mengerjakan berbagai macam proyek
          residensial maupun komersial dan melayani lebih dari 2.000 pelanggan.
        </MKTypography>

        <Grid container spacing={3}>
          {testimonials.map((item) => (
            <Grid item xs={12} md={6} key={item.name}>
              <MKBox
                sx={{
                  height: "100%",
                  backgroundColor: "#ffffff",
                  border: "1px solid #D6D9DE",
                  borderLeft: "4px solid #A41D39",
                  borderRadius: "2.5px",
                  p: { xs: 3, md: 4 },
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 220ms ease, box-shadow 220ms ease",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: "0 14px 32px rgba(20, 21, 22, 0.08)",
                  },
                }}
              >
                <MKBox
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={2}
                >
                  <MKTypography
                    sx={{
                      fontFamily: '"Space Grotesk", sans-serif',
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#A41D39",
                    }}
                  >
                    {item.project}
                  </MKTypography>
                  <MKBox display="flex" gap={0.25} aria-label={`${item.rating} dari 5 bintang`}>
                    {[...Array(item.rating)].map((_, i) => (
                      <StarIcon key={i} sx={{ color: "#D97706", fontSize: "1.05rem" }} />
                    ))}
                  </MKBox>
                </MKBox>

                <MKTypography
                  variant="body2"
                  mb={3}
                  sx={{
                    color: "#3F444D",
                    fontSize: "0.94rem",
                    lineHeight: 1.8,
                    flex: 1,
                  }}
                >
                  &ldquo;{item.review}&rdquo;
                </MKTypography>

                <MKBox
                  display="flex"
                  alignItems="center"
                  gap={2}
                  pt={2}
                  sx={{ borderTop: "1px solid #ECEEF1" }}
                >
                  <MKBox
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "2.5px",
                      backgroundColor: "#141516",
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: '"Space Grotesk", sans-serif',
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      letterSpacing: "0.08em",
                      flexShrink: 0,
                    }}
                  >
                    {item.initials}
                  </MKBox>
                  <MKBox>
                    <MKTypography
                      sx={{
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        color: "#141516",
                        lineHeight: 1.2,
                      }}
                    >
                      {item.name}
                    </MKTypography>
                    <MKTypography
                      sx={{
                        fontSize: "0.8rem",
                        color: "#545860",
                      }}
                    >
                      {item.role} · {item.date}
                    </MKTypography>
                  </MKBox>
                </MKBox>
              </MKBox>
            </Grid>
          ))}
        </Grid>
      </Container>
    </MKBox>
  );
}

export default Testimonials;
