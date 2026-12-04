import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import ExampleCard from "pages/Presentation/components/ExampleCard";
import data from "pages/Presentation/sections/data/designBlocksData";

function DesignBlocks() {
  const renderData = data.map(({ title, description, items }, sectionIdx) => (
    <Grid
      container
      spacing={{ xs: 3, lg: 4 }}
      key={title}
      sx={{
        py: { xs: 4, md: 5 },
        borderTop: sectionIdx === 0 ? "none" : "1px solid #D6D9DE",
      }}
    >
      <Grid item xs={12} lg={3}>
        <MKBox position={{ lg: "sticky" }} top="110px">
          <MKTypography
            sx={{
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#A41D39",
              mb: 0.75,
            }}
          >
            {String(sectionIdx + 1).padStart(2, "0")} / Kategori
          </MKTypography>
          <MKTypography
            variant="h3"
            mb={1.5}
            sx={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 800,
              fontSize: "2rem",
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              color: "#141516",
              lineHeight: 1.05,
            }}
          >
            {title}
          </MKTypography>
          <MKBox sx={{ width: 36, height: 2, backgroundColor: "#A41D39", mb: 1.75 }} />
          <MKTypography
            variant="body2"
            sx={{
              color: "#545860",
              fontSize: "0.92rem",
              lineHeight: 1.7,
              pr: { lg: 2 },
            }}
          >
            {description}
          </MKTypography>
        </MKBox>
      </Grid>

      <Grid item xs={12} lg={9}>
        <Grid container spacing={2}>
          {items.map(({ image, name, count, pro }, index) => (
            <Grid item xs={6} md={4} key={`${title}-${index}`}>
              <a
                href={image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Lihat gambar ${title} ${index + 1} ukuran penuh`}
                style={{ display: "block", textDecoration: "none" }}
              >
                <ExampleCard
                  image={image}
                  alt={`Contoh produk ${title} Indian Jaya ${index + 1}`}
                  name={name}
                  count={count}
                  pro={pro}
                />
              </a>
            </Grid>
          ))}
        </Grid>
      </Grid>
    </Grid>
  ));

  return (
    <MKBox
      component="section"
      py={{ xs: 7, md: 10 }}
      sx={{ backgroundColor: "#ffffff" }}
    >
      <Container maxWidth="lg">
        {/* r-o.com "Recent Work" Header */}
        <MKBox
          display="flex"
          flexDirection={{ xs: "column", md: "row" }}
          alignItems={{ xs: "flex-start", md: "flex-end" }}
          justifyContent="space-between"
          gap={2}
          pb={2.5}
          mb={2}
          sx={{ borderBottom: "2px solid #A41D39" }}
        >
          <MKBox>
            <MKTypography
              sx={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: 700,
                fontSize: "0.78rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#A41D39",
                mb: 0.75,
              }}
            >
              Dokumentasi Lapangan
            </MKTypography>
            <MKTypography
              variant="h2"
              sx={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 800,
                fontSize: { xs: "2.25rem", md: "3.1rem" },
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "#141516",
                lineHeight: 1,
              }}
            >
              Produk &amp; Portofolio Kami
            </MKTypography>
          </MKBox>
          <MKTypography
            variant="body2"
            sx={{ color: "#545860", maxWidth: 420, fontSize: "0.92rem" }}
          >
            Klik setiap foto untuk melihat detail sambungan, rangka, dan hasil akhir pemasangan
            dalam ukuran penuh.
          </MKTypography>
        </MKBox>

        {renderData}
      </Container>
    </MKBox>
  );
}

export default DesignBlocks;
