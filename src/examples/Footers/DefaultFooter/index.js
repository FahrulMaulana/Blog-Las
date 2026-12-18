import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import { trackWhatsAppClick, trackMapsClick } from "utils/analytics";

const serviceHubs = [
  { name: "DEPOK", route: "/jasa-las-depok" },
  { name: "PAMULANG", route: "/jasa-las-pamulang" },
  { name: "BSD CITY", route: "/jasa-las-bsd" },
  { name: "CIPUTAT", route: "/jasa-las-ciputat" },
  { name: "JAKARTA SELATAN", route: "/jasa-las-jakarta-selatan" },
  { name: "SAWANGAN", route: "/jasa-las-sawangan" },
  { name: "CINERE", route: "/jasa-las-cinere" },
  { name: "PARUNG", route: "/jasa-las-parung" },
  { name: "BOGOR", route: "/jasa-las-bogor" },
  { name: "BEKASI", route: "/jasa-las-bekasi" },
  { name: "TANGERANG", route: "/jasa-las-tangerang" },
];

function DefaultFooter({ content }) {
  const { brand, socials, menus, copyright } = content;
  const validSocials = (socials || []).filter((social) => Boolean(social.link));

  return (
    <MKBox
      component="footer"
      sx={{
        backgroundColor: "#A41D39",
        color: "#ffffff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top Angular Steel Accent Strip */}
      <MKBox
        sx={{
          height: "6px",
          background: "linear-gradient(90deg, #141516 0%, #82132A 40%, #C42032 100%)",
        }}
      />

      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 8 }, pb: { xs: 4, md: 5 } }}>
        {/* Footer Top CTA Bar (r-o.com style) */}
        <MKBox
          display="flex"
          flexDirection={{ xs: "column", md: "row" }}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          gap={3}
          pb={4}
          mb={5}
          sx={{ borderBottom: "1px solid rgba(255, 255, 255, 0.24)" }}
        >
          <MKBox display="flex" alignItems="center" gap={1.5}>
            <Link to={brand.route} aria-label={`Kembali ke ${brand.name} beranda`}>
              <MKBox
                sx={{
                  width: 44,
                  height: 44,
                  backgroundColor: "#ffffff",
                  clipPath: "polygon(50% 0%, 100% 22%, 100% 78%, 50% 100%, 0% 78%, 0% 22%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MKBox
                  component="img"
                  src={brand.image}
                  alt={brand.name}
                  width="26"
                  height="26"
                  loading="lazy"
                  decoding="async"
                  sx={{ width: 26, height: 26, objectFit: "contain" }}
                />
              </MKBox>
            </Link>
            <MKBox>
              <MKTypography
                variant="h5"
                color="white"
                sx={{
                  fontFamily: '"Barlow Condensed", sans-serif',
                  fontWeight: 800,
                  fontSize: "1.55rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  lineHeight: 1,
                }}
              >
                {brand.name}
              </MKTypography>
              <MKTypography
                variant="caption"
                sx={{
                  color: "rgba(255,255,255,0.82)",
                  fontFamily: '"Space Grotesk", sans-serif',
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontSize: "0.68rem",
                }}
              >
                Workshop Pondok Petir · Depok
              </MKTypography>
            </MKBox>
          </MKBox>

          <MKTypography
            sx={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 700,
              fontSize: { xs: "1.35rem", md: "1.7rem" },
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#ffffff",
            }}
          >
            KONSTRUKSI BESI PRESISI UNTUK SETIAP PROYEK.
          </MKTypography>

          <MKBox
            component="a"
            href="https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20jasa%20las"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("footer_cta_wa")}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 3,
              py: 1.35,
              backgroundColor: "#ffffff",
              color: "#A41D39",
              borderRadius: "2.5px",
              fontFamily: '"Space Grotesk", sans-serif',
              fontWeight: 700,
              fontSize: "0.78rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              textDecoration: "none",
              whiteSpace: "nowrap",
              transition: "transform 200ms ease, background-color 200ms ease",
              "&:hover": {
                backgroundColor: "#f4f5f6",
                transform: "translateY(-2px)",
              },
            }}
          >
            <span>Hubungi Kami</span>
            <span aria-hidden="true">→</span>
          </MKBox>
        </MKBox>

        {/* Main Sitemap Grid */}
        <Grid container spacing={4}>
          {menus.map(({ name: title, items }) => (
            <Grid key={title} item xs={6} md={3}>
              <MKTypography
                display="block"
                mb={1.75}
                sx={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#ffffff",
                }}
              >
                {title.replace(/:$/, "").trim()}
              </MKTypography>
              <MKBox component="ul" p={0} m={0} sx={{ listStyle: "none" }}>
                {items.map(({ name, route, href }) => (
                  <MKBox key={name} component="li" p={0} mb={1} lineHeight={1.5}>
                    {href ? (
                      <MKTypography
                        component="a"
                        href={href}
                        target={href.startsWith("/") ? undefined : "_blank"}
                        rel={href.startsWith("/") ? undefined : "noopener noreferrer"}
                        onClick={() => {
                          if (href.includes("wa.me")) trackWhatsAppClick("footer_menu_wa");
                          else if (href.includes("google.com/maps")) trackMapsClick("footer_menu_maps");
                        }}
                        sx={{
                          fontFamily: '"Plus Jakarta Sans", sans-serif',
                          fontSize: "0.9rem",
                          fontWeight: 400,
                          color: "rgba(255,255,255,0.88)",
                          textDecoration: "none",
                          transition: "color 180ms ease",
                          "&:hover": {
                            color: "#ffffff",
                            textDecoration: "underline",
                          },
                        }}
                      >
                        {name}
                      </MKTypography>
                    ) : route ? (
                      <MKTypography
                        component={Link}
                        to={route}
                        sx={{
                          fontFamily: '"Plus Jakarta Sans", sans-serif',
                          fontSize: "0.9rem",
                          fontWeight: 400,
                          color: "rgba(255,255,255,0.88)",
                          textDecoration: "none",
                          transition: "color 180ms ease",
                          "&:hover": {
                            color: "#ffffff",
                            textDecoration: "underline",
                          },
                        }}
                      >
                        {name}
                      </MKTypography>
                    ) : (
                      <MKTypography
                        component="span"
                        sx={{
                          fontFamily: '"Plus Jakarta Sans", sans-serif',
                          fontSize: "0.9rem",
                          color: "rgba(255,255,255,0.88)",
                        }}
                      >
                        {name}
                      </MKTypography>
                    )}
                  </MKBox>
                ))}
              </MKBox>
            </Grid>
          ))}
        </Grid>

        {validSocials.length > 0 && (
          <MKBox display="flex" alignItems="center" gap={2} mt={3}>
            {validSocials.map(({ icon, link, label }, key) => (
              <MKTypography
                key={link || key}
                component="a"
                href={link}
                target="_blank"
                rel="noreferrer"
                variant="h5"
                color="white"
                aria-label={label || "Social link"}
                title={label || "Social link"}
              >
                {icon}
              </MKTypography>
            ))}
          </MKBox>
        )}

        {/* Inset Service Hubs Bar (Inspired by r-o.com Regional Offices Strip) */}
        <MKBox
          mt={6}
          mb={4}
          px={{ xs: 2, md: 3 }}
          py={2.5}
          sx={{
            backgroundColor: "rgba(20, 21, 22, 0.22)",
            borderRadius: "4px",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <MKBox
            display="flex"
            flexWrap="wrap"
            justifyContent="center"
            alignItems="center"
            gap={{ xs: 1.5, md: 2.5 }}
          >
            {serviceHubs.map((hub) => (
              <MKBox
                key={hub.name}
                component={Link}
                to={hub.route}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.5,
                  px: 1.25,
                  py: 0.65,
                  borderRadius: "2.5px",
                  color: "#ffffff",
                  textDecoration: "none",
                  transition: "background-color 200ms ease, transform 200ms ease",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.14)",
                    transform: "translateY(-1px)",
                  },
                }}
              >
                <LocationOnOutlinedIcon sx={{ fontSize: "1.05rem", color: "#ffffff" }} />
                <MKTypography
                  component="span"
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 700,
                    fontSize: "0.74rem",
                    letterSpacing: "0.1em",
                    color: "#ffffff",
                  }}
                >
                  {hub.name}
                </MKTypography>
              </MKBox>
            ))}
          </MKBox>
        </MKBox>

        {/* Bottom Copyright */}
        <MKBox
          textAlign="center"
          pt={2}
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.16)",
            "&, & *": {
              color: "rgba(255,255,255,0.88) !important",
              fontSize: "0.82rem !important",
              textTransform: "none !important",
              letterSpacing: "0.02em !important",
            },
          }}
        >
          {copyright}
        </MKBox>
      </Container>
    </MKBox>
  );
}

DefaultFooter.propTypes = {
  content: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.object, PropTypes.array])).isRequired,
};

export default DefaultFooter;
