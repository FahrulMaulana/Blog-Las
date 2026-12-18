/**
=========================================================
* Material Kit 2 React - v2.1.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-kit-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

import { useEffect, lazy, Suspense } from "react";

// react-router components
import { Routes, Route, useLocation } from "react-router-dom";

// @mui material components
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// React Helmet Async
import { HelmetProvider } from "react-helmet-async";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "components/NotFound";

// Material Kit 2 React themes
import theme from "assets/theme";
import Presentation from "layouts/pages/presentation";

// Lazy load service and blog pages
const LasKanopi = lazy(() => import("pages/Services/LasKanopi"));
const LasPagar = lazy(() => import("pages/Services/LasPagar"));
const LasTralis = lazy(() => import("pages/Services/LasTralis"));
const LasStainless = lazy(() => import("pages/Services/LasStainless"));
const LasPanggilan = lazy(() => import("pages/Services/LasPanggilan"));
const LasRailingTangga = lazy(() => import("pages/Services/LasRailingTangga"));
const KusenAluminium = lazy(() => import("pages/Services/KusenAluminium"));
const BlogIndex = lazy(() => import("pages/Blog/BlogIndex"));
const HargaJasaLasTerbaru2026 = lazy(() => import("pages/Blog/HargaJasaLasTerbaru2026"));
const PanduanMemilihAtapKanopi = lazy(() => import("pages/Blog/PanduanMemilihAtapKanopi"));
const PanduanPagarHollowMinimalis = lazy(() => import("pages/Blog/PanduanPagarHollowMinimalis"));
const CaraMenghitungBiayaLas = lazy(() => import("pages/Blog/CaraMenghitungBiayaLas"));
const BiayaKanopiCarport3x5 = lazy(() => import("pages/Blog/BiayaKanopiCarport3x5"));
const ModelPagarLaserCuttingWoodplank = lazy(() => import("pages/Blog/ModelPagarLaserCuttingWoodplank"));
const PerbedaanStainless201Vs304 = lazy(() => import("pages/Blog/PerbedaanStainless201Vs304"));
const HargaLasPanggilanPerTitik = lazy(() => import("pages/Blog/HargaLasPanggilanPerTitik"));
const LocationPage = lazy(() => import("pages/Locations/LocationPage"));

// Material Kit 2 React routes
import routes from "routes";

// Keep this allowlist aligned with the published prerendered location pages.
// Retain :locationSlug so LocationPage can continue reading its route parameter.
const locationPaths = [
  "depok",
  "pamulang",
  "bsd",
  "ciputat",
  "jakarta-selatan",
  "bogor",
  "bekasi",
  "tangerang",
  "sawangan",
  "parung",
  "cinere",
].map((slug) => `/jasa-las-${slug}`);

export default function App() {
  const { pathname } = useLocation();

  // Setting page scroll to 0 when changing the route
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
  }, [pathname]);

  const getRoutes = (allRoutes) =>
    allRoutes.map((route) => {
      if (route.collapse) {
        return getRoutes(route.collapse);
      }

      if (route.route) {
        return <Route exact path={route.route} element={route.component} key={route.key} />;
      }

      return null;
    });

  return (
    <HelmetProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ErrorBoundary>
          <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
            <Routes>
              {getRoutes(routes)}
              <Route path="/" element={<Presentation />} />
              <Route path="/las-kanopi" element={<LasKanopi />} />
              <Route path="/las-pagar" element={<LasPagar />} />
              <Route path="/las-tralis" element={<LasTralis />} />
              <Route path="/las-stainless" element={<LasStainless />} />
              <Route path="/las-panggilan" element={<LasPanggilan />} />
              <Route path="/las-railing-tangga" element={<LasRailingTangga />} />
              <Route path="/kusen-aluminium" element={<KusenAluminium />} />
              <Route path="/blog" element={<BlogIndex />} />
              <Route
                path="/blog/harga-jasa-las-terbaru-2026"
                element={<HargaJasaLasTerbaru2026 />}
              />
              <Route
                path="/blog/panduan-memilih-atap-kanopi-alderon-spandek-polycarbonate"
                element={<PanduanMemilihAtapKanopi />}
              />
              <Route
                path="/blog/panduan-memilih-pagar-besi-hollow-galvanis-minimalis"
                element={<PanduanPagarHollowMinimalis />}
              />
              <Route
                path="/blog/cara-menghitung-biaya-las-dan-persiapan-survei"
                element={<CaraMenghitungBiayaLas />}
              />
              <Route
                path="/blog/biaya-pasang-kanopi-carport-3x5-meter"
                element={<BiayaKanopiCarport3x5 />}
              />
              <Route
                path="/blog/model-pagar-besi-minimalis-laser-cutting-woodplank"
                element={<ModelPagarLaserCuttingWoodplank />}
              />
              <Route
                path="/blog/perbedaan-stainless-201-dan-304-untuk-pagar-railing"
                element={<PerbedaanStainless201Vs304 />}
              />
              <Route
                path="/blog/harga-las-panggilan-per-titik-dan-perbaikan-pagar"
                element={<HargaLasPanggilanPerTitik />}
              />
              <Route
                path="/:locationSlug"
                element={
                  locationPaths.includes(pathname.replace(/\/$/, "")) ? (
                    <LocationPage />
                  ) : (
                    <NotFound />
                  )
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </ThemeProvider>
    </HelmetProvider>
  );
}
