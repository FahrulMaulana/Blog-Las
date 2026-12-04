import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import Collapse from "@mui/material/Collapse";
import Icon from "@mui/material/Icon";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

function DefaultNavbarDropdown({
  name,
  icon,
  children,
  collapseStatus,
  light,
  href,
  route,
  collapse,
  ...rest
}) {
  const isExternal = Boolean(href) && /^https?:\/\//i.test(href);
  const linkComponent = {
    component: "a",
    href,
    ...(isExternal ? { target: "_blank", rel: "noreferrer" } : {}),
  };

  const routeComponent = {
    component: Link,
    to: route,
  };

  return (
    <>
      <MKBox
        {...rest}
        mx={{ xs: 0, lg: 0.75 }}
        px={{ xs: 1.5, lg: 1.25 }}
        py={{ xs: 1.25, lg: 1 }}
        display="flex"
        alignItems="center"
        color={light ? "white" : "dark"}
        sx={{
          cursor: "pointer",
          userSelect: "none",
          textDecoration: "none",
          position: "relative",
          transition: "color 200ms ease",
          "&::after": {
            content: '""',
            position: "absolute",
            left: { xs: 12, lg: 10 },
            right: { xs: 12, lg: 10 },
            bottom: 2,
            height: "2px",
            backgroundColor: light ? "#ffffff" : "#A41D39",
            transform: "scaleX(0)",
            transformOrigin: "left",
            transition: "transform 220ms ease",
          },
          "&:hover": {
            color: light ? "rgba(255,255,255,0.85)" : "#A41D39",
            "&::after": {
              transform: "scaleX(1)",
            },
          },
        }}
        {...(route && routeComponent)}
        {...(href && linkComponent)}
      >
        {icon && (
          <MKTypography
            variant="body2"
            lineHeight={1}
            color="inherit"
            sx={{ alignSelf: "center", mr: 0.75, "& *": { verticalAlign: "middle" } }}
          >
            {icon}
          </MKTypography>
        )}
        <MKTypography
          variant="button"
          color="inherit"
          sx={{
            fontFamily: '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
            fontWeight: 700,
            fontSize: { xs: "0.95rem", lg: "0.8rem" },
            letterSpacing: "0.09em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </MKTypography>
        {collapse && (
          <MKTypography variant="body2" color="inherit" ml={0.25}>
            <Icon sx={{ fontWeight: "normal", verticalAlign: "middle", fontSize: "1rem" }}>
              keyboard_arrow_down
            </Icon>
          </MKTypography>
        )}
      </MKBox>
      {children && (
        <Collapse in={Boolean(collapseStatus)} timeout={300} unmountOnExit>
          {children}
        </Collapse>
      )}
    </>
  );
}

DefaultNavbarDropdown.defaultProps = {
  icon: null,
  children: false,
  collapseStatus: false,
  light: false,
  href: "",
  route: "",
};

DefaultNavbarDropdown.propTypes = {
  name: PropTypes.string.isRequired,
  icon: PropTypes.node,
  children: PropTypes.node,
  collapseStatus: PropTypes.bool,
  light: PropTypes.bool,
  href: PropTypes.string,
  route: PropTypes.string,
  collapse: PropTypes.bool.isRequired,
};

export default DefaultNavbarDropdown;
