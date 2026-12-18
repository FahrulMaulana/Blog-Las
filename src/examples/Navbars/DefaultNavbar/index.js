/* eslint-disable no-param-reassign */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import Container from "@mui/material/Container";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import DefaultNavbarDropdown from "examples/Navbars/DefaultNavbar/DefaultNavbarDropdown";
import DefaultNavbarMobile from "examples/Navbars/DefaultNavbar/DefaultNavbarMobile";
import breakpoints from "assets/theme/base/breakpoints";
import { trackWhatsAppClick } from "utils/analytics";

function DefaultNavbar({
  brand,
  routes,
  transparent,
  light,
  action,
  sticky,
  relative,
  transparentOverHero,
}) {
  const [mobileNavbar, setMobileNavbar] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const openMobileNavbar = () => setMobileNavbar((open) => !open);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const desktop = window.matchMedia(`(min-width: ${breakpoints.values.lg}px)`);
    const closeMobileNavbar = () => setMobileNavbar(false);
    desktop.addEventListener("change", closeMobileNavbar);
    return () => desktop.removeEventListener("change", closeMobileNavbar);
  }, []);

  useEffect(() => {
    if (!transparentOverHero) return undefined;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparentOverHero]);

  const isOverlayMode = Boolean(transparentOverHero && !scrolled && !mobileNavbar);
  const useLightText = Boolean(light || transparent || isOverlayMode);

  const renderNavbarItems = routes.map(({ name, icon, route, href, collapse }) => {
    const resolvedHref = href || "";
    const resolvedRoute = typeof route === "string" ? route : "";

    return (
      <DefaultNavbarDropdown
        key={name}
        name={name}
        icon={icon}
        href={resolvedHref}
        route={resolvedRoute}
        collapse={Boolean(collapse)}
        onClick={() => {
          if (typeof route === "function") route();
        }}
        light={useLightText}
      />
    );
  });

  return (
    <MKBox
      component="header"
      sx={{
        position: transparentOverHero ? "fixed" : sticky ? "sticky" : relative ? "relative" : "sticky",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        transition: "background-color 260ms ease, box-shadow 260ms ease, border-color 260ms ease",
      }}
    >
      {/* Top Architectural Crimson Announcement Strip (r-o.com style) */}
      <MKBox
        sx={{
          backgroundColor: "#A41D39",
          color: "#ffffff",
          textAlign: "center",
          py: 0.65,
          px: 2,
          display: scrolled && transparentOverHero ? "none" : "block",
        }}
      >
        <MKBox
          component="a"
          href="https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20dan%20jadwalkan%20survei%20jasa%20las"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("navbar_announcement_wa")}
          sx={{
            color: "#ffffff",
            textDecoration: "none",
            fontFamily: '"Barlow Condensed", "Space Grotesk", sans-serif',
            fontWeight: 700,
            fontSize: { xs: "0.75rem", sm: "0.85rem" },
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            "&:hover": { opacity: 0.9 },
          }}
        >
          <span>
            <MKBox component="span" display={{ xs: "none", sm: "inline" }}>
              MELAYANI DEPOK, TANGSEL &amp; JABODETABEK ·{" "}
            </MKBox>
            KONSULTASI BENGKEL LAS · 0812-1215-4019
          </span>
          <span aria-hidden="true">→</span>
        </MKBox>
      </MKBox>

      {/* Main Navigation Bar */}
      <MKBox
        sx={{
          backgroundColor: isOverlayMode ? "rgba(20, 21, 22, 0.28)" : "#ffffff",
          backdropFilter: isOverlayMode ? "blur(6px)" : "none",
          borderTop: isOverlayMode ? "none" : "3px solid #A41D39",
          borderBottom: isOverlayMode
            ? "1px solid rgba(255,255,255,0.16)"
            : "1px solid #D6D9DE",
          boxShadow: isOverlayMode ? "none" : "0 8px 24px rgba(20, 21, 22, 0.06)",
          transition: "all 260ms ease",
        }}
      >
        <Container maxWidth="xl">
          <MKBox
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            py={{ xs: 1.15, lg: 1.4 }}
          >
            {/* Brand Shield Emblem + Wordmark */}
            <MKBox
              component={Link}
              to="/"
              aria-label="Kembali ke beranda"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.25,
                textDecoration: "none",
              }}
            >
              <MKBox
                sx={{
                  width: 38,
                  height: 38,
                  backgroundColor: "#A41D39",
                  clipPath: "polygon(50% 0%, 100% 22%, 100% 78%, 50% 100%, 0% 78%, 0% 22%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  p: "2px",
                }}
              >
                <MKBox
                  sx={{
                    width: "100%",
                    height: "100%",
                    backgroundColor: "#ffffff",
                    clipPath: "polygon(50% 0%, 100% 22%, 100% 78%, 50% 100%, 0% 78%, 0% 22%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <MKBox
                    component="img"
                    src="/pngwing.webp"
                    alt="Logo Indian Jaya Las"
                    width="24"
                    height="24"
                    sx={{ width: 24, height: 24, objectFit: "contain" }}
                  />
                </MKBox>
              </MKBox>
              <MKBox>
                <MKTypography
                  component="span"
                  display="block"
                  sx={{
                    fontFamily: '"Barlow Condensed", sans-serif',
                    fontWeight: 800,
                    fontSize: { xs: "1.25rem", md: "1.45rem" },
                    letterSpacing: "0.06em",
                    lineHeight: 1,
                    textTransform: "uppercase",
                    color: useLightText ? "#ffffff" : "#141516",
                  }}
                >
                  {brand}
                </MKTypography>
                <MKTypography
                  component="span"
                  display={{ xs: "none", sm: "block" }}
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontSize: "0.62rem",
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: useLightText ? "rgba(255,255,255,0.75)" : "#545860",
                    mt: 0.25,
                  }}
                >
                  Bengkel Las &amp; Konstruksi Besi
                </MKTypography>
              </MKBox>
            </MKBox>

            {/* Desktop Navigation Links */}
            <MKBox
              component="nav"
              aria-label="Navigasi utama"
              display={{ xs: "none", lg: "flex" }}
              alignItems="center"
              mx="auto"
            >
              {renderNavbarItems}
            </MKBox>

            {/* Action CTA + Mobile Toggle */}
            <MKBox display="flex" alignItems="center" gap={1}>
              {action && (
                <MKBox
                  component={action.type === "internal" ? Link : "a"}
                  {...(action.type === "internal"
                    ? { to: action.route }
                    : {
                        href: action.route,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        onClick: () => {
                          if (action.route && action.route.includes("wa.me")) {
                            trackWhatsAppClick("navbar_cta_wa");
                          }
                        },
                      })}
                  sx={{
                    display: { xs: "none", sm: "inline-flex" },
                    alignItems: "center",
                    gap: 0.75,
                    px: 2.25,
                    py: 1,
                    borderRadius: "2.5px",
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    transition: "all 200ms ease",
                    backgroundColor: isOverlayMode ? "#ffffff" : "#A41D39",
                    color: isOverlayMode ? "#A41D39" : "#ffffff",
                    "&:hover": {
                      backgroundColor: isOverlayMode ? "#f4f5f6" : "#88142C",
                      transform: "translateY(-1px)",
                    },
                  }}
                >
                  <span>{action.label}</span>
                  <span aria-hidden="true">→</span>
                </MKBox>
              )}

              <MKBox
                component="button"
                type="button"
                aria-label={mobileNavbar ? "Tutup menu navigasi" : "Buka menu navigasi"}
                aria-expanded={mobileNavbar}
                aria-controls="mobile-navigation"
                display={{ xs: "inline-flex", lg: "none" }}
                alignItems="center"
                justifyContent="center"
                sx={{
                  cursor: "pointer",
                  border: isOverlayMode
                    ? "1px solid rgba(255,255,255,0.35)"
                    : "1px solid #D6D9DE",
                  borderRadius: "2.5px",
                  background: isOverlayMode ? "rgba(255,255,255,0.08)" : "#ffffff",
                  color: useLightText ? "#ffffff" : "#A41D39",
                  minWidth: 44,
                  minHeight: 44,
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setMobileNavbar(false);
                }}
                onClick={openMobileNavbar}
              >
                {mobileNavbar ? (
                  <CloseIcon fontSize="medium" />
                ) : (
                  <MenuIcon fontSize="medium" />
                )}
              </MKBox>
            </MKBox>
          </MKBox>
        </Container>

        {/* Mobile Drawer */}
        <MKBox display={{ xs: "block", lg: "none" }}>
          <DefaultNavbarMobile
            routes={routes}
            open={mobileNavbar}
            onClose={() => setMobileNavbar(false)}
          />
        </MKBox>
      </MKBox>
    </MKBox>
  );
}

DefaultNavbar.defaultProps = {
  brand: "Indian Jaya Las",
  transparent: false,
  light: false,
  action: false,
  sticky: false,
  relative: false,
  transparentOverHero: false,
};

DefaultNavbar.propTypes = {
  brand: PropTypes.string,
  routes: PropTypes.arrayOf(PropTypes.shape).isRequired,
  transparent: PropTypes.bool,
  light: PropTypes.bool,
  action: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.shape({
      type: PropTypes.oneOf(["external", "internal"]).isRequired,
      route: PropTypes.string.isRequired,
      color: PropTypes.oneOf([
        "primary",
        "secondary",
        "info",
        "success",
        "warning",
        "error",
        "dark",
        "light",
        "default",
        "white",
      ]),
      label: PropTypes.string.isRequired,
    }),
  ]),
  sticky: PropTypes.bool,
  relative: PropTypes.bool,
  transparentOverHero: PropTypes.bool,
};

export default DefaultNavbar;
