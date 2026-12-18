/* eslint-disable prettier/prettier */
import { useState } from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import Collapse from "@mui/material/Collapse";
import MuiLink from "@mui/material/Link";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import DefaultNavbarDropdown from "examples/Navbars/DefaultNavbar/DefaultNavbarDropdown";
import { trackWhatsAppClick, trackPhoneClick } from "utils/analytics";

function DefaultNavbarMobile({ routes, open, onClose }) {
  const [collapse, setCollapse] = useState("");

  const handleSetCollapse = (name) => (collapse === name ? setCollapse(false) : setCollapse(name));

  const renderNavbarItems = routes.map(
    ({ name, icon, collapse: routeCollapses, href, route, collapse: navCollapse }) => (
      <MKBox
        key={name}
        sx={{
          borderBottom: "1px solid rgba(255,255,255,0.14)",
          "&:last-of-type": { borderBottom: "none" },
        }}
      >
        <DefaultNavbarDropdown
          name={name}
          icon={icon}
          light
          collapseStatus={name === collapse}
          onClick={() => {
            if (!navCollapse && onClose) onClose();
            if (typeof route === "function") {
              route();
              setCollapse("");
              return;
            }
            if (navCollapse) {
              handleSetCollapse(name);
            }
          }}
          href={href}
          route={typeof route !== "function" ? route : ""}
          collapse={Boolean(navCollapse)}
        >
          <MKBox sx={{ maxHeight: "15rem", overflowY: "auto", pb: 1 }}>
            {routeCollapses &&
              routeCollapses.map((item) => (
                <MKBox key={item.name} px={2}>
                  {item.collapse ? (
                    <>
                      <MKTypography
                        display="block"
                        variant="button"
                        color="white"
                        fontWeight="bold"
                        py={1}
                        px={0.5}
                      >
                        {item.name}
                      </MKTypography>
                      {item.collapse.map((el) => (
                        <MKTypography
                          key={el.name}
                          component={el.route ? Link : MuiLink}
                          to={el.route ? el.route : ""}
                          href={el.href ? el.href : ""}
                          target={el.href ? "_blank" : ""}
                          rel="noreferrer"
                          display="block"
                          variant="button"
                          color="white"
                          fontWeight="regular"
                          py={0.625}
                          px={2}
                          onClick={onClose}
                        >
                          {el.name}
                        </MKTypography>
                      ))}
                    </>
                  ) : (
                    <MKBox
                      key={item.key || item.name}
                      display="block"
                      component={item.route ? Link : MuiLink}
                      to={item.route ? item.route : ""}
                      href={item.href ? item.href : ""}
                      target={item.href ? "_blank" : ""}
                      rel="noreferrer"
                      onClick={onClose}
                      sx={{ py: 1, px: 1.5, textDecoration: "none" }}
                    >
                      <MKTypography display="block" variant="button" color="white" fontWeight="bold">
                        {item.name}
                      </MKTypography>
                      {item.description && (
                        <MKTypography display="block" variant="caption" color="white" opacity={0.8}>
                          {item.description}
                        </MKTypography>
                      )}
                    </MKBox>
                  )}
                </MKBox>
              ))}
          </MKBox>
        </DefaultNavbarDropdown>
      </MKBox>
    )
  );

  return (
    <Collapse
      id="mobile-navigation"
      in={Boolean(open)}
      timeout="auto"
      unmountOnExit
      onKeyDown={(event) => {
        if (event.key === "Escape" && onClose) onClose();
      }}
    >
      <MKBox
        sx={{
          background: "linear-gradient(180deg, #A41D39 0%, #7E1128 100%)",
          px: 2.5,
          py: 2,
          borderTop: "1px solid rgba(255,255,255,0.18)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.28)",
        }}
      >
        {renderNavbarItems}
        <MKBox
          mt={2}
          pt={2}
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.2)",
            display: "flex",
            gap: 1.5,
          }}
        >
          <MKBox
            component="a"
            href="https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20jasa%20las"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackWhatsAppClick("mobile_drawer_wa");
              if (onClose) onClose();
            }}
            sx={{
              flex: 1,
              textAlign: "center",
              py: 1.25,
              px: 2,
              backgroundColor: "#ffffff",
              color: "#A41D39",
              fontFamily: '"Space Grotesk", sans-serif',
              fontWeight: 700,
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: "2.5px",
            }}
          >
            WhatsApp →
          </MKBox>
          <MKBox
            component="a"
            href="tel:081212154019"
            onClick={() => {
              trackPhoneClick("mobile_drawer_phone");
              if (onClose) onClose();
            }}
            sx={{
              flex: 1,
              textAlign: "center",
              py: 1.25,
              px: 2,
              backgroundColor: "#141516",
              color: "#ffffff",
              fontFamily: '"Space Grotesk", sans-serif',
              fontWeight: 700,
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: "2.5px",
            }}
          >
            Telepon
          </MKBox>
        </MKBox>
      </MKBox>
    </Collapse>
  );
}

DefaultNavbarMobile.propTypes = {
  onClose: PropTypes.func,
  routes: PropTypes.arrayOf(PropTypes.oneOfType([PropTypes.object])).isRequired,
  open: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]).isRequired,
};

export default DefaultNavbarMobile;
