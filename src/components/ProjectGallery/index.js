/* eslint-disable prettier/prettier */
import React from "react";
import PropTypes from "prop-types";
import Grid from "@mui/material/Grid";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

function ProjectGallery({ title, subtitle, items }) {
  return (
    <MKBox my={4}>
      <MKTypography variant="h3" mb={1}>
        {title}
      </MKTypography>
      {subtitle && (
        <MKTypography variant="body2" color="text" mb={2.5}>
          {subtitle}
        </MKTypography>
      )}
      <Grid container spacing={2}>
        {items.map((item) => (
          <Grid item xs={6} md={3} key={item.alt}>
            <MKBox
              component="a"
              href={item.src}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: "block",
                textDecoration: "none",
                border: "1px solid #D6D9DE",
                borderRadius: "2.5px",
                overflow: "hidden",
                backgroundColor: "#ffffff",
                transition: "transform 220ms ease, border-color 220ms ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  borderColor: "#A41D39",
                },
              }}
            >
              <MKBox
                component="img"
                src={item.src}
                alt={item.alt}
                width="320"
                height="240"
                loading="lazy"
                decoding="async"
                sx={{
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              {item.caption && (
                <MKBox px={1.25} py={1}>
                  <MKTypography
                    sx={{
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "#141516",
                      lineHeight: 1.35,
                    }}
                  >
                    {item.caption}
                  </MKTypography>
                </MKBox>
              )}
            </MKBox>
          </Grid>
        ))}
      </Grid>
    </MKBox>
  );
}

ProjectGallery.defaultProps = {
  subtitle: "",
};

ProjectGallery.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
      caption: PropTypes.string,
    })
  ).isRequired,
};

export default ProjectGallery;
