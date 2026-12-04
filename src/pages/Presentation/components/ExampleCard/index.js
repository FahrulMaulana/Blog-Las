import PropTypes from "prop-types";
import Tooltip from "@mui/material/Tooltip";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

function ExampleCard({ image, alt, name, count, pro, ...rest }) {
  const imageTemplate = (
    <MKBox
      bgColor="white"
      sx={{
        borderRadius: "2.5px",
        border: "1px solid #D6D9DE",
        overflow: "hidden",
        position: "relative",
        transition: "transform 260ms ease, box-shadow 260ms ease, border-color 260ms ease",
        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: "#A41D39",
          boxShadow: "0 14px 28px rgba(20, 21, 22, 0.14)",
          "& img": {
            transform: "scale(1.05)",
          },
        },
      }}
      {...rest}
    >
      <MKBox
        component="img"
        src={image}
        alt={alt || name || ""}
        width="320"
        height="260"
        opacity={pro ? 0.6 : 1}
        loading="lazy"
        decoding="async"
        sx={{
          width: "100%",
          height: "auto",
          aspectRatio: "4 / 3",
          objectFit: "cover",
          display: "block",
          transition: "transform 420ms ease",
        }}
      />
    </MKBox>
  );

  return (
    <MKBox position="relative">
      {pro ? (
        <Tooltip title="Pro Element" placement="top">
          {imageTemplate}
        </Tooltip>
      ) : (
        imageTemplate
      )}
      {name || count > 0 ? (
        <MKBox mt={1} lineHeight={1.2}>
          {name && (
            <MKTypography variant="h6" fontWeight="bold">
              {name}
            </MKTypography>
          )}
          {count > 0 && (
            <MKTypography variant="button" fontWeight="regular" color="secondary">
              {count} {count === 1 ? "Example" : "Examples"}
            </MKTypography>
          )}
        </MKBox>
      ) : null}
    </MKBox>
  );
}

ExampleCard.defaultProps = {
  alt: "",
  name: "",
  count: 0,
  pro: false,
};

ExampleCard.propTypes = {
  image: PropTypes.string.isRequired,
  alt: PropTypes.string,
  name: PropTypes.string,
  count: PropTypes.number,
  pro: PropTypes.bool,
};

export default ExampleCard;
