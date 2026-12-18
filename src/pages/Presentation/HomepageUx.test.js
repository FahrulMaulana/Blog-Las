import React from "react";
import { render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import theme from "assets/theme";
import DefaultFooter from "examples/Footers/DefaultFooter";
import footerRoutes from "footer.routes";
import DesignBlocks from "./sections/DesignBlocks";
import BuiltByDevelopers from "./components/BuiltByDevelopers";
import DefaultNavbar from "examples/Navbars/DefaultNavbar";
import { fireEvent } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import Presentation from "./index";

jest.setTimeout(15000);

test("homepage exposes map directions without waiting and floating contact is a real link", async () => {
  window.innerWidth = 1280;
  renderSite(<HelmetProvider><Presentation /></HelmetProvider>);
  const maps = screen.getByRole("link", { name: "Buka alamat bengkel di Google Maps" });
  expect(maps.href).toContain("https://www.google.com/maps/search/?api=1&query=");
  expect(decodeURIComponent(maps.href)).toContain("Pondok Petir Bojongsari Kota Depok");
  expect(screen.queryByText("Loading map...")).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Chat WhatsApp Indian Jaya" })).toHaveAttribute("href", "https://wa.me/6281212154019");
  expect(await screen.findByRole("heading", { name: "Tentang Kami", level: 2 })).toBeInTheDocument();
});

test("about uses a section heading and consistent business name", () => {
  renderSite(<BuiltByDevelopers />);
  expect(screen.getByRole("heading", { level: 2, name: "Tentang Kami" })).toBeInTheDocument();
  expect(screen.getByText(/Bengkel Las Indian Jaya adalah/)).toBeInTheDocument();
});

test("mobile navigation is keyboard operable, announces state and closes after selection", () => {
  window.innerWidth = 390;
  renderSite(<DefaultNavbar routes={[{ name: "Kontak", href: "#kontak" }]} />);
  const toggle = screen.getByRole("button", { name: "Buka menu navigasi" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(within(document.getElementById("mobile-navigation")).getByRole("link", { name: "Kontak" }));
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  fireEvent.keyDown(toggle, { key: "Escape" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("portfolio photos have descriptions and open the actual image instead of home", () => {
  renderSite(<DesignBlocks />);
  const photo = screen.getByRole("img", { name: "Contoh produk Kanopi Indian Jaya 1" });
  expect(photo.closest("a")).toHaveAttribute("href", photo.getAttribute("src"));
  expect(photo.closest("a")).not.toHaveAttribute("href", "/");
  for (const image of screen.getAllByRole("img")) {
    expect(image).not.toHaveAttribute("alt", "");
  }
});

function renderSite(ui) {
  return render(<MemoryRouter><ThemeProvider theme={theme}>{ui}</ThemeProvider></MemoryRouter>);
}

test("footer navigation and workshop address lead to useful destinations", () => {
  renderSite(<DefaultFooter content={footerRoutes} />);
  expect(screen.getByRole("link", { name: "Produk" })).toHaveAttribute("href", "/#portfolio");
  expect(screen.getByRole("link", { name: "Kanopi" })).toHaveAttribute("href", "/las-kanopi");
  const address = screen.getByRole("link", { name: /JL.Bambu Kuning/i });
  expect(address.href).toBe("https://www.google.com/maps/search/?api=1&query=JL.Bambu%20Kuning%20RT%20006%20RW%20001%20Pondok%20Petir%20Bojongsari%20Kota%20Depok");
  for (const label of ["Home", "Kontak", "Pagar", "Tangga", "Teralis", "Kusen Alumunium"]) {
    expect(screen.getByRole("link", { name: label })).toHaveAttribute("href");
  }
});

test("hero video switches cleanly between monitor (16:9) and mobile (9:16) sources", () => {
  const originalMatchMedia = window.matchMedia;
  try {
    window.matchMedia = jest.fn((query) => ({
      matches: query === "(min-width: 768px)",
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }));
    const { container, unmount } = renderSite(<HelmetProvider><Presentation /></HelmetProvider>);
    const desktopVideo = container.querySelector("video");
    expect(desktopVideo).toHaveAttribute("src", "/videos/hero-desktop.mp4");
    expect(desktopVideo).toHaveAttribute("data-video-mode", "desktop");
    unmount();

    window.matchMedia = jest.fn((query) => ({
      matches: false,
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }));
    const mobileRender = renderSite(<HelmetProvider><Presentation /></HelmetProvider>);
    const mobileVideo = mobileRender.container.querySelector("video");
    expect(mobileVideo).toHaveAttribute("src", "/videos/hero-mobile.mp4");
    expect(mobileVideo).toHaveAttribute("data-video-mode", "mobile");
  } finally {
    window.matchMedia = originalMatchMedia;
  }
});

test("homepage contact links fire GA4 conversion events when clicked", () => {
  const originalGtag = window.gtag;
  window.gtag = jest.fn();
  try {
    renderSite(<HelmetProvider><Presentation /></HelmetProvider>);
    fireEvent.click(screen.getByRole("link", { name: "Chat WhatsApp Indian Jaya" }));
    expect(window.gtag).toHaveBeenCalledWith(
      "event",
      "whatsapp_click",
      expect.objectContaining({ event_category: "conversion", event_label: "homepage_floating_wa" })
    );

    fireEvent.click(screen.getByRole("link", { name: "Buka alamat bengkel di Google Maps" }));
    expect(window.gtag).toHaveBeenCalledWith(
      "event",
      "maps_click",
      expect.objectContaining({ event_category: "engagement", event_label: "homepage_workshop_maps" })
    );
  } finally {
    window.gtag = originalGtag;
  }
});
