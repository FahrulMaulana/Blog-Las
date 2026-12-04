import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Container from "@mui/material/Container";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import PropTypes from "prop-types";

function Breadcrumb({ items }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <MKBox
        component="nav"
        aria-label="Breadcrumb"
        sx={{
          backgroundColor: "#F7F8F9",
          borderBottom: "1px solid #D6D9DE",
          py: 1.25,
        }}
      >
        <Container maxWidth="lg">
          {items.map((item, i) => (
            <MKTypography
              key={item.name}
              component="span"
              sx={{
                fontFamily: '"Space Grotesk", sans-serif',
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#545860",
              }}
            >
              {i < items.length - 1 ? (
                <MKTypography
                  component={Link}
                  to={item.path}
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#A41D39",
                    textDecoration: "none",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  {item.name}
                </MKTypography>
              ) : (
                item.name
              )}
              {i < items.length - 1 && (
                <MKBox component="span" mx={1} sx={{ color: "#9197A0" }}>
                  /
                </MKBox>
              )}
            </MKTypography>
          ))}
        </Container>
      </MKBox>
    </>
  );
}

Breadcrumb.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Breadcrumb;
