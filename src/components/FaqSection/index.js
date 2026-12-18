/* eslint-disable prettier/prettier */
import React from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

function FaqSection({ title, items, includeSchema = true }) {
  return (
    <>
      {includeSchema && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: items.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.a,
                },
              })),
            })}
          </script>
        </Helmet>
      )}
      <MKBox my={4}>
        <MKTypography variant="h3" mb={2}>
          {title}
        </MKTypography>
        <MKBox display="flex" flexDirection="column" gap={2}>
          {items.map((item) => (
            <MKBox
              key={item.q}
              p={2.5}
              sx={{
                backgroundColor: "#F7F8F9",
                border: "1px solid #E2E5EA",
                borderLeft: "3px solid #A41D39",
                borderRadius: "2.5px",
              }}
            >
              <MKTypography variant="h6" mb={0.75} sx={{ color: "#141516" }}>
                {item.q}
              </MKTypography>
              <MKTypography variant="body2" color="text" sx={{ lineHeight: 1.7 }}>
                {item.a}
              </MKTypography>
            </MKBox>
          ))}
        </MKBox>
      </MKBox>
    </>
  );
}

FaqSection.defaultProps = {
  includeSchema: true,
};

FaqSection.propTypes = {
  title: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      q: PropTypes.string.isRequired,
      a: PropTypes.string.isRequired,
    })
  ).isRequired,
  includeSchema: PropTypes.bool,
};

export default FaqSection;
