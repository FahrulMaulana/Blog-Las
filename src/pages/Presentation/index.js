/* eslint-disable prettier/prettier */
import React, { useRef, useState, useEffect, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

// @mui material components
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

// @mui icons
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

// Material Kit 2 React components
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

// Layout components
import DefaultFooter from "examples/Footers/DefaultFooter";
import DefaultNavbar from "examples/Navbars/DefaultNavbar";
import Information from "pages/Presentation/sections/Information";

// Lazy Load untuk sections non-critical
const DesignBlocks = lazy(() => import("pages/Presentation/sections/DesignBlocks"));
const Download = lazy(() => import("pages/Presentation/sections/Download"));
const Testimonials = lazy(() => import("pages/Presentation/sections/Testimonials"));
const BuiltByDevelopers = lazy(() => import("./components/BuiltByDevelopers"));

// Routes
import footerRoutes from "footer.routes";
import { trackWhatsAppClick, trackPhoneClick, trackMapsClick } from "utils/analytics";

// Images
import bgImage from "assets/images/las.webp";
import kanopiIcon from "assets/images/kanopi11.webp";
import pagarIcon from "assets/images/pagar/pagar1.webp";
import teralisIcon from "assets/images/teralis/teralis.webp";
import tanggaIcon from "assets/images/tangga/tangga1.webp";
import kusenIcon from "assets/images/kusen/kusen3.webp";
import lasElektrodaIcon from "assets/images/Las-Elektroda.webp";

const heroSlides = [
  {
    key: "konstruksi",
    label: "Konstruksi Besi",
    lead: "Jasa las profesional untuk kanopi, pagar, tralis, dan stainless steel di Depok, Pamulang, BSD, Ciputat & sekitarnya.",
    ctaLabel: "Chat WhatsApp Sekarang",
    ctaHref:
      "https://wa.me/6281212154019?text=Halo,%20saya%20ingin%20konsultasi%20tentang%20jasa%20las",
    external: true,
  },
  {
    key: "workshop",
    label: "Workshop Presisi",
    lead: "Dikerjakan langsung di workshop Pondok Petir, Bojongsari dengan ukuran terukur, pengelasan kuat, dan finishing rapi.",
    ctaLabel: "Lihat Portofolio",
    ctaHref: "#portfolio",
    external: false,
  },
  {
    key: "estimasi",
    label: "Estimasi Jelas",
    lead: "Pahami satuan meter lari dan m², ketebalan rangka hollow, baja ringan, hingga pilihan atap Alderon & spandek sebelum memesan.",
    ctaLabel: "Panduan Harga 2026",
    ctaTo: "/blog/harga-jasa-las-terbaru-2026",
    external: false,
  },
];

const stats = [
  { number: "1.000+", label: "Proyek Selesai" },
  { number: "15+", label: "Tahun Pengalaman" },
  { number: "2.000+", label: "Pelanggan Dilayani" },
  { number: "FREE", label: "Survey & Pemasangan" },
];

const servicesCatalog = [
  {
    title: "Las Kanopi",
    specs: ["Kanopi Baja Ringan", "Rangka Besi Hollow", "Atap Alderon & Spandek", "Polycarbonate"],
    link: "/las-kanopi",
    image: kanopiIcon,
  },
  {
    title: "Las Pagar",
    specs: ["Pagar Minimalis", "Besi Hollow Galvanis", "Pagar Sliding & Lipat", "Besi Tempa Custom"],
    link: "/las-pagar",
    image: pagarIcon,
  },
  {
    title: "Las Tralis",
    specs: ["Tralis Jendela", "Pintu Pengaman", "Motif Minimalis & Klasik", "Custom Ukuran"],
    link: "/las-tralis",
    image: teralisIcon,
  },
  {
    title: "Tangga & Railing",
    specs: ["Tangga Rebah & Putar", "Railing Tangga Minimalis", "Railing Balkon Lantai 2", "Handrail Besi & Kayu"],
    link: "/las-railing-tangga",
    image: tanggaIcon,
  },
  {
    title: "Kusen Aluminium",
    specs: ["Kusen 3 & 4 Inch", "Jendela Casement/Sliding", "Pintu Kaca Aluminium", "Partisi Rumah & Ruko"],
    link: "/kusen-aluminium",
    image: kusenIcon,
  },
  {
    title: "Las Panggilan",
    specs: ["Perbaikan Pagar & Engsel", "Ganti Roda Sliding", "Renovasi Atap Kanopi", "Depok & Tangsel"],
    link: "/las-panggilan",
    image: lasElektrodaIcon,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Konsultasi & Survey",
    description:
      "Diskusikan kebutuhan lewat WhatsApp, lalu tim kami melakukan survei dan pengukuran langsung di lokasi.",
  },
  {
    step: "02",
    title: "Desain & Estimasi",
    description:
      "Kami menyusun gambar kerja, spesifikasi material, serta rincian estimasi biaya secara transparan.",
  },
  {
    step: "03",
    title: "Fabrikasi Workshop",
    description:
      "Pengerjaan pemotongan, perakitan, pengelasan, dan pengecatan dikerjakan tim berpengalaman di workshop.",
  },
  {
    step: "04",
    title: "Quality Check",
    description:
      "Pemeriksaan kekuatan sambungan las, presisi dimensi, dan kerapatan finishing sebelum pengiriman.",
  },
  {
    step: "05",
    title: "Instalasi & Serah Terima",
    description:
      "Pengiriman dan pemasangan di lokasi sampai terpasang kokoh dan diperiksa bersama pelanggan.",
  },
];

const serviceAreas = [
  // Explicit whitelist: names without an existing exact-match route stay text.
  { name: "Depok", href: "/jasa-las-depok" },
  { name: "Pamulang", href: "/jasa-las-pamulang" },
  { name: "BSD", href: "/jasa-las-bsd" },
  { name: "Ciputat", href: "/jasa-las-ciputat" },
  { name: "Serpong" },
  { name: "Bojongsari" },
  { name: "Sawangan", href: "/jasa-las-sawangan" },
  { name: "Cinere", href: "/jasa-las-cinere" },
  { name: "Lenteng Agung" },
  { name: "Jagakarsa" },
  { name: "Jakarta Selatan", href: "/jasa-las-jakarta-selatan" },
  { name: "Tangerang Selatan" },
];

const featuredArticles = [
  {
    slug: "/blog/harga-jasa-las-terbaru-2026",
    category: "Estimasi Biaya",
    title: "Biaya Las Besi & Harga Kanopi, Pagar per Meter 2026",
    excerpt: "Tabel harga terbaru, skema borongan tenaga vs per titik, dan kalkulator simulasi m².",
    image: bgImage,
  },
  {
    slug: "/blog/biaya-pasang-kanopi-carport-3x5-meter",
    category: "Simulasi Carport",
    title: "Biaya Pasang Kanopi Carport 3×5 Meter (15 m²)",
    excerpt: "Simulasi lengkap carport 1 mobil untuk spandek, Alderon RS, Twinwall & polycarbonate.",
    image: kanopiIcon,
  },
  {
    slug: "/blog/model-pagar-besi-minimalis-laser-cutting-woodplank",
    category: "Inspirasi Pagar",
    title: "Model Pagar Minimalis 2026: Laser Cutting & Woodplank",
    excerpt: "Perbandingan plat laser cutting CNC, woodplank GRC, expanded metal & hollow galvanis.",
    image: pagarIcon,
  },
  {
    slug: "/blog/harga-las-panggilan-per-titik-dan-perbaikan-pagar",
    category: "Las Panggilan",
    title: "Harga Las Panggilan per Titik & Servis Pagar/Kanopi",
    excerpt: "Kisaran biaya perbaikan engsel turun, ganti roda sliding macet & cek jadwal kunjungan.",
    image: lasElektrodaIcon,
  },
];

const homepageFaqs = [
  {
    q: "Area mana saja yang dilayani Bengkel Las Indian Jaya?",
    a: "Workshop kami berada di Pondok Petir, Bojongsari, Kota Depok, dan melayani pemasangan serta perbaikan untuk wilayah Depok, Pamulang, BSD, Ciputat, Sawangan, Cinere, Jakarta Selatan, Parung, Bogor, Bekasi, dan Tangerang.",
  },
  {
    q: "Layanan las apa saja yang bisa dikerjakan?",
    a: "Kami mengerjakan pembuatan dan pemasangan kanopi (baja ringan, hollow, Alderon, spandek, polycarbonate), pagar besi minimalis dan sliding, tralis jendela & pintu, tangga & railing stainless steel, kusen aluminium, hingga jasa las panggilan untuk perbaikan.",
  },
  {
    q: "Bagaimana cara menghitung estimasi biaya kanopi dan pagar?",
    a: "Kanopi dihitung berdasarkan luas bidang dalam m² (panjang × lebar), sedangkan pagar umumnya dihitung dari panjang × tinggi (m²). Harga final dikonfirmasi setelah survei lokasi sesuai ketebalan besi, jenis atap, dan kondisi tumpuan.",
  },
  {
    q: "Bagaimana cara menjadwalkan survei pengukuran lokasi?",
    a: "Hubungi kami melalui WhatsApp atau telepon di 081212154019 dengan mengirimkan foto area, perkiraan ukuran awal, model yang diinginkan, serta alamat lokasi untuk menyepakati jadwal survei.",
  },
];

function Presentation() {
  const homeRef = useRef(null);
  const layananRef = useRef(null);
  const benefitRef = useRef(null);
  const tentangKamiRef = useRef(null);
  const produkRef = useRef(null);
  const prosesRef = useRef(null);
  const testiRef = useRef(null);
  const kontakRef = useRef(null);
  const areaRef = useRef(null);
  const videoRef = useRef(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      return window.matchMedia("(min-width: 768px)").matches;
    }
    return true;
  });
  const [isVideoPaused, setIsVideoPaused] = useState(() => {
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined;
    const mq = window.matchMedia("(min-width: 768px)");
    const updateViewport = (event) => setIsDesktop(event.matches);
    setIsDesktop(mq.matches);
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", updateViewport);
      return () => mq.removeEventListener("change", updateViewport);
    }
    return undefined;
  }, []);

  const videoSrc = isDesktop ? "/videos/hero-desktop.mp4" : "/videos/hero-mobile.mp4";

  const toggleVideoPlayback = () => {
    setIsVideoPaused((prev) => {
      const nextPaused = !prev;
      const videoEl = videoRef.current;
      if (videoEl) {
        try {
          if (nextPaused && typeof videoEl.pause === "function") {
            videoEl.pause();
          } else if (!nextPaused && typeof videoEl.play === "function") {
            const playPromise = videoEl.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(() => {});
            }
          }
        } catch (e) {
          // Ignore media errors in non-video environments
        }
      }
      return nextPaused;
    });
  };

  const handleScroll = (ref) => {
    if (ref && ref.current && typeof ref.current.scrollIntoView === "function") {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentSlide = heroSlides[activeSlide];

  return (
    <>
      <Helmet>
        <title>
          Bengkel Las Indian Jaya - Jasa Las Kanopi, Pagar, Tralis Depok &amp; Tangerang Selatan
        </title>
        <meta
          name="description"
          content="Bengkel Las Indian Jaya melayani jasa las kanopi, pagar, tralis, stainless di Depok, Pamulang, BSD, Ciputat. Free survey & pemasangan. Hubungi 081212154019"
        />
        <meta
          name="keywords"
          content="bengkel las depok, jasa las pamulang, las kanopi depok, las pagar tangerang selatan, tukang las terdekat, bengkel las panggilan, indian jaya las"
        />
        <link rel="canonical" href="https://indianjayalas.com/" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://indianjayalas.com/" />
        <meta property="og:title" content="Bengkel Las Indian Jaya - Depok & Tangerang Selatan" />
        <meta
          property="og:description"
          content="Jasa las profesional untuk kanopi, pagar, tralis, stainless. Free survey & pemasangan."
        />
        <meta property="og:image" content="https://indianjayalas.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Bengkel Las Indian Jaya Depok dan Tangerang Selatan"
        />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://indianjayalas.com/" />
        <meta
          property="twitter:title"
          content="Bengkel Las Indian Jaya - Depok & Tangerang Selatan"
        />
        <meta
          property="twitter:description"
          content="Jasa las profesional untuk kanopi, pagar, tralis, stainless."
        />
        <meta property="twitter:image" content="https://indianjayalas.com/og-image.jpg" />

        {/* JSON-LD WebSite Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Indian Jaya Las",
            alternateName: "Bengkel Las Indian Jaya",
            url: "https://indianjayalas.com/",
            inLanguage: "id-ID",
          })}
        </script>

        {/* JSON-LD FAQPage Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homepageFaqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          })}
        </script>

        {/* JSON-LD LocalBusiness Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Indian Jaya Las",
            image: "https://indianjayalas.com/logo.jpg",
            description:
              "Bengkel las profesional melayani jasa pembuatan dan pemasangan kanopi, pagar, tralis, dan stainless steel di Depok dan Tangerang Selatan",
            address: {
              "@type": "PostalAddress",
              streetAddress: "JL.BAMBU KUNING RT 006 RW 001 PONDOK PETIR",
              addressLocality: "Bojongsari",
              addressRegion: "Depok",
              postalCode: "16516",
              addressCountry: "ID",
            },
            url: "https://indianjayalas.com",
            telephone: "081212154019",
            priceRange: "$$",
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "08:00",
                closes: "17:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Sunday",
                opens: "08:00",
                closes: "14:00",
              },
            ],
            areaServed: [
              { "@type": "City", name: "Depok" },
              { "@type": "City", name: "Pamulang" },
              { "@type": "City", name: "BSD" },
              { "@type": "City", name: "Ciputat" },
              { "@type": "City", name: "Serpong" },
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Layanan Las",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Jasa Las Kanopi",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Jasa Las Pagar",
                  },
                },
              ],
            },
          })}
        </script>
      </Helmet>

      <DefaultNavbar
        brand="Indian Jaya Las"
        routes={[
          { name: "Beranda", href: "#home", route: () => handleScroll(homeRef) },
          { name: "Tentang Kami", href: "#tentang-kami", route: () => handleScroll(tentangKamiRef) },
          { name: "Layanan", href: "#layanan", route: () => handleScroll(layananRef) },
          { name: "Portfolio", href: "#portfolio", route: () => handleScroll(produkRef) },
          { name: "Proses Kerja", href: "#proses-kerja", route: () => handleScroll(prosesRef) },
          { name: "Blog", route: "/blog" },
          { name: "Kontak", href: "#kontak", route: () => handleScroll(kontakRef) },
        ]}
        action={{
          type: "external",
          route: "https://wa.me/6281212154019",
          label: "Hubungi Kami",
          color: "primary",
        }}
        transparentOverHero
        sticky
      />

      <MKBox component="main" id="main-content" sx={{ backgroundColor: "#ffffff", overflowX: "clip" }}>
        {/* ============================================================
            SECTION 1: FULL-BLEED DUAL-VIDEO ARCHITECTURAL HERO (r-o.com style)
            Desktop (min-width: 768px): 16:9 Landscape Video (/videos/hero-desktop.mp4)
            Mobile (< 768px): 9:16 Portrait Video (/videos/hero-mobile.mp4)
           ============================================================ */}
        <MKBox
          ref={homeRef}
          id="home"
          component="section"
          sx={{
            position: "relative",
            width: "100%",
            minHeight: { xs: "92vh", md: "94vh" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            overflow: "hidden",
            backgroundColor: "#141516",
            pt: { xs: 16, md: 20 },
            pb: { xs: 12, md: 16 },
          }}
        >
          {/* Responsive Full-Bleed Background Video */}
          <MKBox
            component="video"
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            poster={bgImage}
            autoPlay={!isVideoPaused}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            data-video-mode={isDesktop ? "desktop" : "mobile"}
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              zIndex: 0,
              pointerEvents: "none",
            }}
          />

          {/* Cinematic Architectural Scrim Overlay */}
          <MKBox
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              background:
                "linear-gradient(180deg, rgba(16,17,19,0.74) 0%, rgba(16,17,19,0.46) 44%, rgba(16,17,19,0.82) 100%)",
            }}
          />

          {/* Subtle Crimson Forge Glow Accent */}
          <MKBox
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              background:
                "radial-gradient(circle at 50% 35%, rgba(164, 29, 57, 0.16) 0%, transparent 62%)",
              pointerEvents: "none",
            }}
          />

          {/* Hero Foreground Content */}
          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
            <MKBox sx={{ maxWidth: 860, mx: "auto", textAlign: "center" }}>
              {/* Top Eyebrow */}
              <MKTypography
                sx={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: { xs: "0.72rem", md: "0.82rem" },
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.86)",
                  mb: 2,
                }}
              >
                Workshop Depok · Tangerang Selatan · Jabodetabek
              </MKTypography>

              {/* Hero Display H1 */}
              <MKTypography
                variant="h1"
                color="white"
                mb={3}
                sx={{
                  fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif',
                  fontWeight: 800,
                  fontSize: { xs: "2.85rem", sm: "3.85rem", md: "5rem" },
                  lineHeight: 1.02,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  textShadow: "0 4px 24px rgba(0,0,0,0.45)",
                }}
              >
                Bengkel Las Profesional{" "}
                <MKBox
                  component="span"
                  sx={{
                    color: "#ffffff",
                    display: "inline-block",
                    borderBottom: "4px solid #A41D39",
                    pb: 0.25,
                  }}
                >
                  Indian Jaya
                </MKBox>
              </MKTypography>

              {/* r-o.com Horizontal Split Lead Copy + CTA Buttons */}
              <MKBox
                display="flex"
                flexDirection={{ xs: "column", md: "row" }}
                alignItems="center"
                justifyContent="center"
                gap={{ xs: 3, md: 4 }}
                mt={3.5}
                mb={{ xs: 5, md: 6 }}
              >
                <MKTypography
                  variant="body1"
                  sx={{
                    color: "rgba(255,255,255,0.92)",
                    maxWidth: 460,
                    textAlign: { xs: "center", md: "left" },
                    fontSize: { xs: "0.98rem", md: "1.08rem" },
                    lineHeight: 1.65,
                    textShadow: "0 1px 10px rgba(0,0,0,0.45)",
                  }}
                >
                  {currentSlide.lead}
                </MKTypography>

                <MKBox
                  display="flex"
                  flexDirection={{ xs: "column", sm: "row" }}
                  gap={1.5}
                  flexShrink={0}
                >
                  {currentSlide.ctaTo ? (
                    <MKBox
                      component={Link}
                      to={currentSlide.ctaTo}
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 1.25,
                        px: 3.5,
                        py: 1.65,
                        backgroundColor: "#ffffff",
                        color: "#A41D39",
                        borderRadius: "2.5px",
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontWeight: 700,
                        fontSize: "0.82rem",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        textDecoration: "none",
                        transition: "transform 200ms ease, background-color 200ms ease",
                        "&:hover": {
                          backgroundColor: "#f4f5f6",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      <span>{currentSlide.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </MKBox>
                  ) : (
                    <MKBox
                      component="a"
                      href={currentSlide.ctaHref}
                      target={currentSlide.external ? "_blank" : undefined}
                      rel={currentSlide.external ? "noopener noreferrer" : undefined}
                      onClick={(e) => {
                        if (currentSlide.external) {
                          trackWhatsAppClick("homepage_hero_cta");
                        } else if (currentSlide.ctaHref === "#portfolio") {
                          e.preventDefault();
                          handleScroll(produkRef);
                        }
                      }}
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 1.25,
                        px: 3.5,
                        py: 1.65,
                        backgroundColor: "#ffffff",
                        color: "#A41D39",
                        borderRadius: "2.5px",
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontWeight: 700,
                        fontSize: "0.82rem",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        textDecoration: "none",
                        transition: "transform 200ms ease, background-color 200ms ease",
                        "&:hover": {
                          backgroundColor: "#f4f5f6",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      <span>{currentSlide.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </MKBox>
                  )}

                  <MKBox
                    component="a"
                    href="tel:081212154019"
                    onClick={() => trackPhoneClick("homepage_hero_phone")}
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      px: 3,
                      py: 1.65,
                      backgroundColor: "rgba(20, 21, 22, 0.45)",
                      backdropFilter: "blur(8px)",
                      border: "1px solid rgba(255,255,255,0.45)",
                      color: "#ffffff",
                      borderRadius: "2.5px",
                      fontFamily: '"Space Grotesk", sans-serif',
                      fontWeight: 700,
                      fontSize: "0.82rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      transition: "background-color 200ms ease, border-color 200ms ease",
                      "&:hover": {
                        backgroundColor: "rgba(255,255,255,0.14)",
                        borderColor: "#ffffff",
                      },
                    }}
                  >
                    Telepon Langsung
                  </MKBox>
                </MKBox>
              </MKBox>

              {/* r-o.com Signature Glass Pill Slide Pager */}
              <MKBox
                role="tablist"
                aria-label="Sorotan layanan Indian Jaya Las"
                sx={{
                  maxWidth: 560,
                  mx: "auto",
                  p: 0.6,
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.45)",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.06) 100%)",
                  backdropFilter: "blur(10px)",
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 0.5,
                }}
              >
                {heroSlides.map((slide, idx) => {
                  const active = idx === activeSlide;
                  return (
                    <MKBox
                      key={slide.key}
                      component="button"
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSlide(idx)}
                      sx={{
                        cursor: "pointer",
                        border: 0,
                        borderRadius: "999px",
                        py: 0.85,
                        px: { xs: 1, sm: 2 },
                        fontFamily: '"Barlow Condensed", "Space Grotesk", sans-serif',
                        fontWeight: 700,
                        fontSize: { xs: "0.78rem", sm: "0.92rem" },
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#ffffff",
                        background: active
                          ? "linear-gradient(90deg, #A41D39 0%, #C42032 100%)"
                          : "transparent",
                        transition: "background 220ms ease",
                        "&:hover": {
                          background: active
                            ? "linear-gradient(90deg, #A41D39 0%, #C42032 100%)"
                            : "rgba(255,255,255,0.12)",
                        },
                      }}
                    >
                      {slide.label}
                    </MKBox>
                  );
                })}
              </MKBox>
            </MKBox>
          </Container>

          {/* Subtle Video Play/Pause Control */}
          <MKBox
            component="button"
            type="button"
            onClick={toggleVideoPlayback}
            aria-label={isVideoPaused ? "Putar video latar" : "Jeda video latar"}
            title={isVideoPaused ? "Putar video" : "Jeda video"}
            sx={{
              position: "absolute",
              right: { xs: 16, md: 32 },
              bottom: { xs: 68, md: 96 },
              zIndex: 3,
              width: 40,
              height: 40,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.4)",
              backgroundColor: "rgba(20, 21, 22, 0.52)",
              backdropFilter: "blur(6px)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "background-color 200ms ease, border-color 200ms ease",
              "&:hover": {
                backgroundColor: "#A41D39",
                borderColor: "#A41D39",
              },
            }}
          >
            {isVideoPaused ? (
              <PlayArrowIcon sx={{ fontSize: "1.2rem" }} />
            ) : (
              <PauseIcon sx={{ fontSize: "1.2rem" }} />
            )}
          </MKBox>

          {/* Signature Bottom Polygonal Chevron Cutout SVG (r-o.com motif) */}
          <MKBox
            aria-hidden="true"
            sx={{
              position: "absolute",
              bottom: -1,
              left: 0,
              right: 0,
              zIndex: 2,
              lineHeight: 0,
              pointerEvents: "none",
            }}
          >
            <svg
              viewBox="0 0 1600 92"
              preserveAspectRatio="none"
              style={{ width: "100%", height: "clamp(36px, 5vw, 76px)", display: "block" }}
            >
              <polygon points="0,0 800,82 1600,0 1600,92 0,92" fill="#ffffff" />
            </svg>
          </MKBox>
        </MKBox>

        {/* ============================================================
            SECTION 2: ARCHITECTURAL STATS STRIP (r-o.com #section-2)
           ============================================================ */}
        <MKBox
          component="section"
          aria-label="Statistik Indian Jaya Las"
          sx={{
            backgroundColor: "#ffffff",
            pt: { xs: 3, md: 4 },
            pb: { xs: 4, md: 5 },
          }}
        >
          <Container maxWidth="lg">
            <MKBox sx={{ borderBottom: "1px solid #BCBCBC", pb: { xs: 4, md: 5 } }}>
              <Grid container spacing={{ xs: 3, md: 2 }}>
                {stats.map((stat) => (
                  <Grid item xs={6} md={3} key={stat.label} textAlign="center">
                    <MKTypography
                      sx={{
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontWeight: 700,
                        fontSize: { xs: "2rem", md: "2.6rem" },
                        lineHeight: 1.05,
                        color: "#A41D39",
                        mb: 0.75,
                      }}
                    >
                      {stat.number}
                    </MKTypography>
                    <MKTypography
                      sx={{
                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                        fontWeight: 600,
                        fontSize: { xs: "0.78rem", md: "0.86rem" },
                        letterSpacing: "0.04em",
                        color: "#545860",
                      }}
                    >
                      {stat.label}
                    </MKTypography>
                  </Grid>
                ))}
              </Grid>
            </MKBox>
          </Container>
        </MKBox>

        {/* ============================================================
            SECTION 3: TENTANG KAMI (r-o.com Hexagonal Mission Split)
           ============================================================ */}
        <div ref={tentangKamiRef} id="tentang-kami">
          <Suspense
            fallback={
              <MKBox py={6} textAlign="center">
                <MKTypography variant="body2">Loading...</MKTypography>
              </MKBox>
            }
          >
            <BuiltByDevelopers />
          </Suspense>
        </div>

        {/* ============================================================
            SECTION 4: KEUNGGULAN KAMI (r-o.com Our Values)
           ============================================================ */}
        <MKBox ref={benefitRef} id="benefit">
          <Information />
        </MKBox>

        {/* ============================================================
            SECTION 5: LAYANAN LAS KAMI (r-o.com Who We Serve 3x2 Tiles)
           ============================================================ */}
        <MKBox
          ref={layananRef}
          id="layanan"
          component="section"
          py={{ xs: 7, md: 10 }}
          sx={{
            backgroundColor: "#ffffff",
            borderTop: "2px solid #A41D39",
          }}
        >
          <Container maxWidth="lg">
            <MKBox
              display="flex"
              flexDirection={{ xs: "column", md: "row" }}
              alignItems={{ xs: "flex-start", md: "flex-end" }}
              justifyContent="space-between"
              gap={2}
              mb={4.5}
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
                  Kapabilitas Fabrikasi
                </MKTypography>
                <MKTypography
                  variant="h2"
                  sx={{
                    fontFamily: '"Barlow Condensed", sans-serif',
                    fontWeight: 800,
                    fontSize: { xs: "2.35rem", md: "3.2rem" },
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    color: "#141516",
                    lineHeight: 1,
                  }}
                >
                  Layanan Las Kami
                </MKTypography>
              </MKBox>
              <MKTypography
                variant="body1"
                sx={{ color: "#545860", fontSize: "0.96rem", maxWidth: 440 }}
              >
                Mengerjakan kebutuhan konstruksi logam untuk hunian, ruko, cluster perumahan, dan
                area komersial.
              </MKTypography>
            </MKBox>

            {/* 3x2 Full-Bleed Architectural Photo Grid (r-o.com signature) */}
            <Grid container spacing={1.25}>
              {servicesCatalog.map((service) => (
                <Grid item xs={12} sm={6} lg={4} key={service.title}>
                  <MKBox
                    component={Link}
                    to={service.link}
                    sx={{
                      display: "block",
                      position: "relative",
                      aspectRatio: { xs: "4 / 3", md: "1 / 1" },
                      overflow: "hidden",
                      borderRadius: "2.5px",
                      backgroundColor: "#141516",
                      textDecoration: "none",
                      "&:hover img": {
                        transform: "scale(1.06)",
                      },
                      "&:hover .tile-bar": {
                        transform: "scaleX(1)",
                      },
                      "&:hover .tile-arrow": {
                        transform: "translateX(4px)",
                      },
                    }}
                  >
                    <MKBox
                      component="img"
                      src={service.image}
                      alt={service.title}
                      width="420"
                      height="420"
                      loading="lazy"
                      decoding="async"
                      sx={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />

                    {/* Dark Architectural Overlay */}
                    <MKBox
                      aria-hidden="true"
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(16,17,19,0.78) 0%, rgba(16,17,19,0.34) 55%, rgba(16,17,19,0.76) 100%)",
                      }}
                    />

                    {/* Top-Left Overlaid Typography (r-o.com tile layout) */}
                    <MKBox
                      sx={{
                        position: "relative",
                        zIndex: 2,
                        height: "100%",
                        p: { xs: 2.75, md: 3.25 },
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <MKBox>
                        <MKTypography
                          variant="h3"
                          color="white"
                          mb={1.5}
                          sx={{
                            fontFamily: '"Space Grotesk", sans-serif',
                            fontWeight: 700,
                            fontSize: { xs: "1.25rem", md: "1.4rem" },
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            lineHeight: 1.15,
                          }}
                        >
                          {service.title}
                        </MKTypography>
                        <MKBox component="ul" p={0} m={0} sx={{ listStyle: "none" }}>
                          {service.specs.map((spec) => (
                            <MKBox
                              component="li"
                              key={spec}
                              sx={{
                                color: "rgba(255,255,255,0.88)",
                                fontFamily: '"Plus Jakarta Sans", sans-serif',
                                fontSize: "0.86rem",
                                lineHeight: 1.65,
                              }}
                            >
                              {spec}
                            </MKBox>
                          ))}
                        </MKBox>
                      </MKBox>

                      <MKBox
                        display="inline-flex"
                        alignItems="center"
                        gap={0.75}
                        sx={{
                          color: "#ffffff",
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontWeight: 700,
                          fontSize: "0.75rem",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                        }}
                      >
                        <span>Lihat Detail</span>
                        <ArrowForwardIcon
                          className="tile-arrow"
                          sx={{ fontSize: "1rem", transition: "transform 220ms ease" }}
                        />
                      </MKBox>
                    </MKBox>

                    {/* Crimson Bottom Hover Accent Bar */}
                    <MKBox
                      className="tile-bar"
                      aria-hidden="true"
                      sx={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: "4px",
                        backgroundColor: "#A41D39",
                        zIndex: 3,
                        transform: "scaleX(0)",
                        transformOrigin: "left",
                        transition: "transform 260ms ease",
                      }}
                    />
                  </MKBox>
                </Grid>
              ))}
            </Grid>
          </Container>
        </MKBox>

        {/* ============================================================
            SECTION 6: PORTOFOLIO PROYEK (DesignBlocks)
           ============================================================ */}
        <div ref={produkRef} id="portfolio">
          <Suspense
            fallback={
              <MKBox py={6} textAlign="center">
                <MKTypography variant="body2">Loading...</MKTypography>
              </MKBox>
            }
          >
            <DesignBlocks />
          </Suspense>
        </div>

        {/* ============================================================
            SECTION 7: PROSES KERJA (5-Step Architectural Sequence)
           ============================================================ */}
        <MKBox
          ref={prosesRef}
          id="proses-kerja"
          component="section"
          py={{ xs: 7, md: 10 }}
          sx={{
            backgroundColor: "#F7F8F9",
            borderTop: "1px solid #D6D9DE",
            borderBottom: "1px solid #D6D9DE",
          }}
        >
          <Container maxWidth="lg">
            <MKBox
              display="flex"
              flexDirection={{ xs: "column", md: "row" }}
              alignItems={{ xs: "flex-start", md: "center" }}
              gap={{ xs: 1.5, md: 4 }}
              mb={2.5}
            >
              <MKTypography
                variant="h2"
                sx={{
                  fontFamily: '"Barlow Condensed", sans-serif',
                  fontWeight: 800,
                  fontSize: { xs: "2.2rem", md: "3rem" },
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "#141516",
                  whiteSpace: { xs: "normal", md: "nowrap" },
                  lineHeight: 1,
                }}
              >
                Proses Kerja Kami
              </MKTypography>
              <MKBox
                sx={{
                  flexGrow: 1,
                  width: { xs: "100%", md: "auto" },
                  height: "2px",
                  backgroundColor: "#A41D39",
                }}
              />
            </MKBox>

            <MKTypography variant="body1" mb={5} sx={{ color: "#545860", maxWidth: 660 }}>
              Alur kerja terstruktur untuk memastikan spesifikasi material, ukuran, dan jadwal
              pemasangan sesuai kesepakatan.
            </MKTypography>

            <Grid container spacing={2.5}>
              {processSteps.map((item) => (
                <Grid item xs={12} sm={6} lg={2.4} key={item.step}>
                  <MKBox
                    sx={{
                      height: "100%",
                      backgroundColor: "#ffffff",
                      border: "1px solid #D6D9DE",
                      borderTop: "3px solid #A41D39",
                      borderRadius: "2.5px",
                      p: 3,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <MKTypography
                      sx={{
                        fontFamily: '"Barlow Condensed", sans-serif',
                        fontWeight: 800,
                        fontSize: "2.1rem",
                        lineHeight: 1,
                        color: "#A41D39",
                        mb: 1.5,
                      }}
                    >
                      {item.step}
                    </MKTypography>
                    <MKTypography
                      variant="h4"
                      mb={1}
                      sx={{
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontWeight: 700,
                        fontSize: "0.98rem",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        color: "#141516",
                      }}
                    >
                      {item.title}
                    </MKTypography>
                    <MKTypography
                      variant="body2"
                      sx={{ color: "#545860", fontSize: "0.88rem", lineHeight: 1.65 }}
                    >
                      {item.description}
                    </MKTypography>
                  </MKBox>
                </Grid>
              ))}
            </Grid>
          </Container>
        </MKBox>

        {/* ============================================================
            SECTION 8: TESTIMONI PELANGGAN
           ============================================================ */}
        <div ref={testiRef} id="testimoni">
          <Suspense
            fallback={
              <MKBox py={6} textAlign="center">
                <MKTypography variant="body2">Loading...</MKTypography>
              </MKBox>
            }
          >
            <Testimonials />
          </Suspense>
        </div>

        {/* ============================================================
            SECTION 8B: PANDUAN & ARTIKEL LAS (r-o.com RO News Style)
           ============================================================ */}
        <MKBox
          component="section"
          py={{ xs: 7, md: 9 }}
          sx={{
            backgroundColor: "#ffffff",
            borderTop: "1px solid #D6D9DE",
          }}
        >
          <Container maxWidth="lg">
            <MKBox
              display="flex"
              flexDirection={{ xs: "column", md: "row" }}
              alignItems={{ xs: "flex-start", md: "center" }}
              justifyContent="space-between"
              gap={2}
              pb={2.5}
              mb={4}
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
                  Edukasi &amp; Spesifikasi Material
                </MKTypography>
                <MKTypography
                  variant="h2"
                  sx={{
                    fontFamily: '"Barlow Condensed", sans-serif',
                    fontWeight: 800,
                    fontSize: { xs: "2.2rem", md: "3rem" },
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    color: "#141516",
                    lineHeight: 1,
                  }}
                >
                  Panduan &amp; Artikel Las
                </MKTypography>
              </MKBox>
              <MKBox
                component={Link}
                to="/blog"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.75,
                  color: "#A41D39",
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  "&:hover": { color: "#88142C" },
                }}
              >
                <span>Semua Artikel</span>
                <span aria-hidden="true">→</span>
              </MKBox>
            </MKBox>

            <Grid container spacing={3}>
              {featuredArticles.map((article) => (
                <Grid item xs={12} sm={6} lg={3} key={article.slug}>
                  <MKBox
                    component={Link}
                    to={article.slug}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                      backgroundColor: "#ffffff",
                      border: "1px solid #D6D9DE",
                      borderRadius: "2.5px",
                      overflow: "hidden",
                      textDecoration: "none",
                      transition: "transform 220ms ease, box-shadow 220ms ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 14px 28px rgba(20, 21, 22, 0.1)",
                      },
                    }}
                  >
                    <MKBox sx={{ borderRight: "4px solid #A41D39", overflow: "hidden" }}>
                      <MKBox
                        component="img"
                        src={article.image}
                        alt={article.title}
                        width="320"
                        height="180"
                        loading="lazy"
                        decoding="async"
                        sx={{ width: "100%", height: 155, objectFit: "cover", display: "block" }}
                      />
                    </MKBox>
                    <MKBox p={2.5} display="flex" flexDirection="column" flexGrow={1}>
                      <MKTypography
                        sx={{
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "#A41D39",
                          mb: 0.75,
                        }}
                      >
                        {article.category}
                      </MKTypography>
                      <MKTypography
                        variant="h5"
                        mb={1}
                        sx={{
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontWeight: 700,
                          fontSize: "1rem",
                          lineHeight: 1.35,
                          color: "#141516",
                        }}
                      >
                        {article.title}
                      </MKTypography>
                      <MKTypography
                        variant="body2"
                        mb={2}
                        sx={{ color: "#545860", fontSize: "0.86rem", lineHeight: 1.6, flexGrow: 1 }}
                      >
                        {article.excerpt}
                      </MKTypography>
                      <MKTypography
                        component="span"
                        sx={{
                          fontFamily: '"Space Grotesk", sans-serif',
                          fontWeight: 700,
                          fontSize: "0.75rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "#A41D39",
                        }}
                      >
                        Baca Panduan →
                      </MKTypography>
                    </MKBox>
                  </MKBox>
                </Grid>
              ))}
            </Grid>
          </Container>
        </MKBox>

        {/* ============================================================
            SECTION 8C: PERTANYAAN UMUM (FAQ — Synced with FAQPage Schema)
           ============================================================ */}
        <MKBox
          component="section"
          id="faq"
          py={{ xs: 7, md: 9 }}
          sx={{
            backgroundColor: "#ffffff",
            borderTop: "1px solid #D6D9DE",
          }}
        >
          <Container maxWidth="lg">
            <MKBox
              display="flex"
              flexDirection={{ xs: "column", md: "row" }}
              alignItems={{ xs: "flex-start", md: "center" }}
              gap={{ xs: 1.5, md: 4 }}
              mb={4}
            >
              <MKTypography
                variant="h2"
                sx={{
                  fontFamily: '"Barlow Condensed", sans-serif',
                  fontWeight: 800,
                  fontSize: { xs: "2.2rem", md: "3rem" },
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "#141516",
                  whiteSpace: { xs: "normal", md: "nowrap" },
                  lineHeight: 1,
                }}
              >
                Pertanyaan Umum (FAQ)
              </MKTypography>
              <MKBox
                sx={{
                  flexGrow: 1,
                  width: { xs: "100%", md: "auto" },
                  height: "2px",
                  backgroundColor: "#A41D39",
                }}
              />
            </MKBox>

            <Grid container spacing={2.5}>
              {homepageFaqs.map((item) => (
                <Grid item xs={12} md={6} key={item.q}>
                  <MKBox
                    sx={{
                      height: "100%",
                      p: 3,
                      backgroundColor: "#F7F8F9",
                      border: "1px solid #D6D9DE",
                      borderLeft: "4px solid #A41D39",
                      borderRadius: "2.5px",
                    }}
                  >
                    <MKTypography
                      variant="h4"
                      mb={1}
                      sx={{
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontWeight: 700,
                        fontSize: "1rem",
                        color: "#141516",
                      }}
                    >
                      {item.q}
                    </MKTypography>
                    <MKTypography
                      variant="body2"
                      sx={{ color: "#494E57", fontSize: "0.9rem", lineHeight: 1.7 }}
                    >
                      {item.a}
                    </MKTypography>
                  </MKBox>
                </Grid>
              ))}
            </Grid>
          </Container>
        </MKBox>

        {/* ============================================================
            SECTION 9: AREA LAYANAN & LOKASI WORKSHOP
           ============================================================ */}
        <MKBox
          ref={areaRef}
          id="area-layanan"
          component="section"
          py={{ xs: 7, md: 9 }}
          sx={{
            backgroundColor: "#F7F8F9",
            borderTop: "1px solid #D6D9DE",
          }}
        >
          <Container maxWidth="lg">
            <MKBox
              display="flex"
              flexDirection={{ xs: "column", md: "row" }}
              alignItems={{ xs: "flex-start", md: "center" }}
              gap={{ xs: 1.5, md: 4 }}
              mb={5}
            >
              <MKTypography
                variant="h2"
                sx={{
                  fontFamily: '"Barlow Condensed", sans-serif',
                  fontWeight: 800,
                  fontSize: { xs: "2.2rem", md: "3rem" },
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "#141516",
                  whiteSpace: { xs: "normal", md: "nowrap" },
                  lineHeight: 1,
                }}
              >
                Area Layanan Kami
              </MKTypography>
              <MKBox
                sx={{
                  flexGrow: 1,
                  width: { xs: "100%", md: "auto" },
                  height: "2px",
                  backgroundColor: "#A41D39",
                }}
              />
            </MKBox>

            <Grid container spacing={4}>
              {/* Left: Wilayah Layanan (7 exact-match links + 5 unlinked names) */}
              <Grid item xs={12} md={6}>
                <MKTypography
                  variant="h3"
                  mb={1}
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#141516",
                  }}
                >
                  Wilayah Layanan
                </MKTypography>
                <MKTypography variant="body2" mb={3} sx={{ color: "#545860" }}>
                  Melayani seluruh wilayah Depok, Tangerang Selatan, dan Jakarta Selatan dari
                  workshop utama Pondok Petir.
                </MKTypography>

                <Grid container spacing={1.5}>
                  {serviceAreas.map((area) => (
                    <Grid item xs={6} sm={4} key={area.name}>
                      <MKBox
                        component={area.href ? "a" : "div"}
                        href={area.href}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          minHeight: 48,
                          px: 1.5,
                          py: 1.25,
                          backgroundColor: "#ffffff",
                          border: "1px solid #D6D9DE",
                          borderRadius: "2.5px",
                          textDecoration: "none",
                          color: area.href ? "#141516" : "#545860",
                          transition: "all 180ms ease",
                          ...(area.href
                            ? {
                                "&:hover": {
                                  backgroundColor: "#A41D39",
                                  borderColor: "#A41D39",
                                  color: "#ffffff",
                                },
                              }
                            : {}),
                        }}
                      >
                        <MKTypography
                          component="span"
                          sx={{
                            fontFamily: '"Space Grotesk", sans-serif',
                            fontWeight: 700,
                            fontSize: "0.82rem",
                            letterSpacing: "0.04em",
                            color: "inherit",
                            textAlign: "center",
                          }}
                        >
                          {area.name}
                        </MKTypography>
                      </MKBox>
                    </Grid>
                  ))}
                </Grid>
              </Grid>

              {/* Right: Lokasi Bengkel */}
              <Grid item xs={12} md={6}>
                <MKTypography
                  variant="h3"
                  mb={2.5}
                  sx={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#141516",
                  }}
                >
                  Lokasi Bengkel
                </MKTypography>

                <MKBox
                  sx={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #D6D9DE",
                    borderTop: "3px solid #A41D39",
                    borderRadius: "2.5px",
                    p: 3.5,
                  }}
                >
                  <MKBox
                    component="a"
                    href="https://www.google.com/maps/search/?api=1&query=JL.Bambu%20Kuning%20RT%20006%20RW%20001%20Pondok%20Petir%20Bojongsari%20Kota%20Depok"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buka alamat bengkel di Google Maps"
                    onClick={() => trackMapsClick("homepage_workshop_maps")}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      minHeight: 130,
                      p: 2.5,
                      mb: 3,
                      borderRadius: "2.5px",
                      backgroundColor: "#141516",
                      color: "#ffffff",
                      textAlign: "center",
                      textDecoration: "none",
                      transition: "background-color 200ms ease",
                      "&:hover": {
                        backgroundColor: "#A41D39",
                      },
                    }}
                  >
                    <PlaceOutlinedIcon sx={{ fontSize: "2rem", mb: 0.75, color: "#ffffff" }} />
                    <MKTypography
                      sx={{
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontWeight: 700,
                        fontSize: "0.9rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#ffffff",
                      }}
                    >
                      Buka alamat bengkel di Google Maps →
                    </MKTypography>
                    <MKTypography sx={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.8)", mt: 0.5 }}>
                      Cari alamat dan petunjuk arah ke workshop. Peta dibuka di tab baru.
                    </MKTypography>
                  </MKBox>

                  <MKBox display="flex" flexDirection="column" gap={1.5}>
                    <MKBox display="flex" gap={1.25} alignItems="flex-start">
                      <PlaceOutlinedIcon sx={{ color: "#A41D39", fontSize: "1.2rem", mt: 0.25 }} />
                      <MKTypography variant="body2" sx={{ color: "#3F444D" }}>
                        <strong>Alamat:</strong> JL.BAMBU KUNING RT 006 RW 001 PONDOK PETIR
                        BOJONGSARI KOTA DEPOK
                      </MKTypography>
                    </MKBox>
                    <MKBox display="flex" gap={1.25} alignItems="center">
                      <PhoneOutlinedIcon sx={{ color: "#A41D39", fontSize: "1.2rem" }} />
                      <MKTypography variant="body2" sx={{ color: "#3F444D" }}>
                        <strong>Telepon:</strong>{" "}
                        <a
                          href="tel:081212154019"
                          onClick={() => trackPhoneClick("homepage_workshop_phone")}
                          style={{ color: "#A41D39", fontWeight: 700, textDecoration: "none" }}
                        >
                          081212154019
                        </a>
                      </MKTypography>
                    </MKBox>
                    <MKBox display="flex" gap={1.25} alignItems="center">
                      <AccessTimeOutlinedIcon sx={{ color: "#A41D39", fontSize: "1.2rem" }} />
                      <MKTypography variant="body2" sx={{ color: "#3F444D" }}>
                        <strong>Jam Buka:</strong> Senin - Sabtu: 08.00 - 17.00 WIB
                      </MKTypography>
                    </MKBox>
                  </MKBox>
                </MKBox>
              </Grid>
            </Grid>
          </Container>
        </MKBox>

        {/* ============================================================
            SECTION 10: CTA BAND (Download)
           ============================================================ */}
        <div ref={kontakRef} id="kontak">
          <Suspense
            fallback={
              <MKBox py={6} textAlign="center">
                <MKTypography variant="body2">Loading...</MKTypography>
              </MKBox>
            }
          >
            <Download />
          </Suspense>
        </div>

        {/* ============================================================
            FOOTER (Deep Crimson r-o.com Style)
           ============================================================ */}
        <DefaultFooter content={footerRoutes} />

        {/* Floating WhatsApp Button (preserves exact SEO/UX test contract) */}
        <MKBox
          component="a"
          href="https://wa.me/6281212154019"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp Indian Jaya"
          onClick={() => trackWhatsAppClick("homepage_floating_wa")}
          display="block"
          position="fixed"
          bottom={{ xs: "24px", lg: "32px" }}
          right={{ xs: "20px", lg: "32px" }}
          zIndex="1000"
          sx={{
            cursor: "pointer",
            borderRadius: "50%",
            boxShadow: "0 10px 26px rgba(20, 21, 22, 0.3)",
            transition: "transform 220ms ease",
            "&:hover": { transform: "scale(1.06)" },
          }}
        >
          <img
            src="/wa.webp"
            alt="WhatsApp Logo"
            width="60"
            height="60"
            style={{ width: "60px", height: "60px", display: "block" }}
            loading="lazy"
            decoding="async"
          />
        </MKBox>
      </MKBox>
    </>
  );
}

export default Presentation;
