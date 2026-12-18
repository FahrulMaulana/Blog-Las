/* eslint-disable prettier/prettier */
import React, { useState } from "react";
import PropTypes from "prop-types";
import Grid from "@mui/material/Grid";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import { trackWhatsAppClick } from "utils/analytics";

const OPTIONS = {
  kanopi: [
    { id: "hollow-spandek", label: "Rangka Hollow + Atap Spandek", min: 280000, max: 380000 },
    { id: "bajaringan-galvalum", label: "Baja Ringan + Galvalum", min: 300000, max: 400000 },
    { id: "alderon-rs", label: "Baja Ringan / Hollow + Alderon RS (1 Lapis)", min: 400000, max: 520000 },
    { id: "alderon-twinwall", label: "Besi Hollow + Alderon Twinwall (2 Lapis)", min: 480000, max: 680000 },
    { id: "polycarbonate", label: "Rangka Hollow + Polycarbonate", min: 450000, max: 600000 },
  ],
  pagar: [
    { id: "hollow-minimalis", label: "Pagar Besi Hollow Minimalis", min: 250000, max: 350000 },
    { id: "hollow-woodplank", label: "Pagar Hollow + Woodplank / GRC", min: 350000, max: 500000 },
    { id: "laser-cutting", label: "Pagar Plat Laser Cutting Motif", min: 500000, max: 750000 },
    { id: "besi-tempa", label: "Pagar Besi Tempa Klasik", min: 400000, max: 600000 },
  ],
};

function formatRupiah(value) {
  return `Rp ${Math.round(value).toLocaleString("id-ID")}`;
}

function CostCalculator({ defaultCategory = "kanopi", source = "cost_calculator" }) {
  const [category, setCategory] = useState(defaultCategory);
  const [specId, setSpecId] = useState(OPTIONS[defaultCategory][0].id);
  const [length, setLength] = useState(defaultCategory === "kanopi" ? "5" : "4");
  const [widthOrHeight, setWidthOrHeight] = useState(defaultCategory === "kanopi" ? "3" : "1.5");

  const specs = OPTIONS[category];
  const selectedSpec = specs.find((item) => item.id === specId) || specs[0];

  const parsedLength = Math.max(0.5, parseFloat(length) || 0);
  const parsedSecond = Math.max(0.5, parseFloat(widthOrHeight) || 0);
  const area = Math.round(parsedLength * parsedSecond * 100) / 100;
  const minTotal = area * selectedSpec.min;
  const maxTotal = area * selectedSpec.max;

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    setSpecId(OPTIONS[nextCategory][0].id);
    setLength(nextCategory === "kanopi" ? "5" : "4");
    setWidthOrHeight(nextCategory === "kanopi" ? "3" : "1.5");
  };

  const waMessage = encodeURIComponent(
    `Halo Indian Jaya Las, saya baru coba simulasi estimasi ${category === "kanopi" ? "Kanopi" : "Pagar"}:\n` +
      `- Spesifikasi: ${selectedSpec.label}\n` +
      `- Ukuran awal: ${parsedLength} m × ${parsedSecond} m (${area} m²)\n` +
      `- Kisaran kalkulator: ${formatRupiah(minTotal)} - ${formatRupiah(maxTotal)}\n` +
      `Mohon info jadwal survei dan penawaran detailnya.`
  );

  return (
    <MKBox
      my={4}
      p={{ xs: 2.5, md: 3.5 }}
      sx={{
        backgroundColor: "#F7F8F9",
        border: "1px solid #D6D9DE",
        borderTop: "4px solid #A41D39",
        borderRadius: "2.5px",
      }}
    >
      <MKTypography
        sx={{
          fontFamily: '"Space Grotesk", sans-serif',
          fontSize: "0.74rem",
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#A41D39",
          mb: 0.75,
        }}
      >
        Simulasi Cepat (m²)
      </MKTypography>
      <MKTypography
        variant="h3"
        mb={1}
        sx={{
          fontFamily: '"Barlow Condensed", sans-serif',
          fontWeight: 800,
          fontSize: { xs: "1.65rem", md: "2rem" },
          textTransform: "uppercase",
          color: "#141516",
        }}
      >
        Kalkulator Estimasi Biaya Kanopi &amp; Pagar
      </MKTypography>
      <MKTypography variant="body2" color="text" mb={2.5}>
        Masukkan perkiraan ukuran awal untuk melihat gambaran anggaran sebelum jadwal survei lokasi.
      </MKTypography>

      {/* Category Switcher */}
      <MKBox display="flex" gap={1.25} mb={2.5} flexWrap="wrap">
        {[
          { key: "kanopi", label: "Hitung Kanopi (P × L)" },
          { key: "pagar", label: "Hitung Pagar (P × T)" },
        ].map((tab) => {
          const active = category === tab.key;
          return (
            <MKBox
              key={tab.key}
              component="button"
              type="button"
              onClick={() => handleCategoryChange(tab.key)}
              sx={{
                cursor: "pointer",
                px: 2.25,
                py: 1,
                borderRadius: "2.5px",
                border: active ? "1px solid #A41D39" : "1px solid #D6D9DE",
                backgroundColor: active ? "#A41D39" : "#ffffff",
                color: active ? "#ffffff" : "#141516",
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: 700,
                fontSize: "0.8rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {tab.label}
            </MKBox>
          );
        })}
      </MKBox>

      <Grid container spacing={2} alignItems="flex-end">
        <Grid item xs={12} md={6}>
          <MKTypography
            component="label"
            htmlFor={`calc-spec-${source}`}
            display="block"
            mb={0.75}
            sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#141516" }}
          >
            Pilih Kombinasi Material
          </MKTypography>
          <select
            id={`calc-spec-${source}`}
            value={selectedSpec.id}
            onChange={(e) => setSpecId(e.target.value)}
            style={{
              width: "100%",
              padding: "11px 12px",
              borderRadius: "2.5px",
              border: "1px solid #BCBCBC",
              backgroundColor: "#ffffff",
              color: "#141516",
              fontSize: "0.92rem",
            }}
          >
            {specs.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} ({formatRupiah(item.min)}–{formatRupiah(item.max)}/m²)
              </option>
            ))}
          </select>
        </Grid>

        <Grid item xs={6} md={3}>
          <MKTypography
            component="label"
            htmlFor={`calc-len-${source}`}
            display="block"
            mb={0.75}
            sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#141516" }}
          >
            Panjang (meter)
          </MKTypography>
          <input
            id={`calc-len-${source}`}
            type="number"
            min="0.5"
            max="50"
            step="0.5"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "2.5px",
              border: "1px solid #BCBCBC",
              backgroundColor: "#ffffff",
              color: "#141516",
              fontSize: "0.95rem",
            }}
          />
        </Grid>

        <Grid item xs={6} md={3}>
          <MKTypography
            component="label"
            htmlFor={`calc-wh-${source}`}
            display="block"
            mb={0.75}
            sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#141516" }}
          >
            {category === "kanopi" ? "Lebar (meter)" : "Tinggi (meter)"}
          </MKTypography>
          <input
            id={`calc-wh-${source}`}
            type="number"
            min="0.5"
            max="20"
            step="0.1"
            value={widthOrHeight}
            onChange={(e) => setWidthOrHeight(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "2.5px",
              border: "1px solid #BCBCBC",
              backgroundColor: "#ffffff",
              color: "#141516",
              fontSize: "0.95rem",
            }}
          />
        </Grid>
      </Grid>

      {/* Live Result Box */}
      <MKBox
        mt={3}
        p={2.5}
        sx={{
          backgroundColor: "#141516",
          color: "#ffffff",
          borderRadius: "2.5px",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <MKBox>
          <MKTypography
            sx={{
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: "0.74rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.75)",
            }}
          >
            Luas Bidang: {area} m² · Kisaran Anggaran Awal
          </MKTypography>
          <MKTypography
            sx={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontWeight: 800,
              fontSize: { xs: "1.65rem", md: "2.1rem" },
              color: "#ffffff",
              lineHeight: 1.15,
              mt: 0.5,
            }}
          >
            {formatRupiah(minTotal)} – {formatRupiah(maxTotal)}
          </MKTypography>
        </MKBox>

        <MKBox
          component="a"
          href={`https://wa.me/6281212154019?text=${waMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick(`calculator_${source}`)}
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
            px: 3,
            py: 1.5,
            backgroundColor: "#A41D39",
            color: "#ffffff",
            borderRadius: "2.5px",
            fontFamily: '"Space Grotesk", sans-serif',
            fontWeight: 700,
            fontSize: "0.8rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            textDecoration: "none",
            whiteSpace: "nowrap",
            "&:hover": { backgroundColor: "#C42032" },
          }}
        >
          <span>Kirim Simulasi ke WhatsApp</span>
          <span aria-hidden="true">→</span>
        </MKBox>
      </MKBox>

      <MKTypography variant="caption" display="block" mt={1.5} sx={{ color: "#545860", lineHeight: 1.5 }}>
        *Hasil kalkulator merupakan kisaran perkiraan anggaran awal, bukan penawaran mengikat.
        Biaya akhir disesuaikan dengan ketebalan profil material, talang/aksesoris, pembongkaran
        lama (jika ada), dan hasil pengukuran survei lapangan.
      </MKTypography>
    </MKBox>
  );
}

CostCalculator.propTypes = {
  defaultCategory: PropTypes.oneOf(["kanopi", "pagar"]),
  source: PropTypes.string,
};

export default CostCalculator;
