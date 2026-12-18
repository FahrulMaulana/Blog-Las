/* eslint-disable prettier/prettier */
import React from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import MKButton from "components/MKButton";
import DefaultNavbar from "examples/Navbars/DefaultNavbar";
import DefaultFooter from "examples/Footers/DefaultFooter";
import Breadcrumb from "components/Breadcrumb";
import ProjectGallery from "components/ProjectGallery";
import FaqSection from "components/FaqSection";
import footerRoutes from "footer.routes";
import { trackWhatsAppClick } from "utils/analytics";

import kanopi1 from "assets/images/kanopi11.webp";
import pagar1 from "assets/images/pagar/pagar1.webp";
import teralis1 from "assets/images/teralis/teralis.webp";
import tangga1 from "assets/images/tangga/tangga1.webp";

const locationData = {
  depok: {
    name: "Depok",
    slug: "depok",
    description:
      "Melayani jasa las profesional di seluruh wilayah Kota Depok termasuk Margonda, Sawangan, Bojongsari, Cinere, Cimanggis, Beji, dan sekitarnya.",
    areas: ["Margonda", "Sawangan", "Bojongsari", "Cinere", "Cimanggis", "Beji", "Pancoran Mas", "Limo"],
    highlight:
      "Workshop kami berada di Pondok Petir, Bojongsari, Depok. Kirim pin lokasi serta foto akses agar kebutuhan survei dan pengiriman dapat dibahas; waktu tempuh tidak dijanjikan.",
    propertyContext:
      "Kebutuhan bengkel las di Depok sangat beragam, mulai dari rumah tapak perumahan di Sawangan dan Bojongsari, renovasi pagar cluster di Cinere dan Beji, hingga kanopi teras ruko dan kost di koridor Margonda.",
    popularProjects: [
      "Kanopi carport rangka besi hollow galvanis + atap Alderon Twinwall atau spandek pasir",
      "Pagar besi hollow minimalis sliding & lipat untuk lebar jalan perumahan Depok",
      "Tralis jendela dan pintu pengaman rumah tingkat serta kost-kostan area Beji dan Margonda",
      "Railing tangga, balkon, dan perbaikan las panggilan untuk engsel pagar turun",
    ],
    localTip:
      "Karena workshop utama kami berada di Pondok Petir, Bojongsari, pemilik rumah di Depok juga dapat berdiskusi lebih fleksibel mengenai survei pengukuran, cek sampel ketebalan besi hollow, serta penjadwalan pemasangan.",
  },
  pamulang: {
    name: "Pamulang",
    slug: "pamulang",
    description:
      "Jasa las untuk kebutuhan rumah dan ruko di area Pamulang dan sekitarnya. Melayani perumahan, cluster, dan ruko di Pamulang 1, Pamulang 2, Pondok Benda, hingga Bambu Apus.",
    areas: ["Pamulang 1", "Pamulang 2", "Pondok Benda", "Benda Baru", "Kedaung", "Bambu Apus", "Pamulang Barat", "Pamulang Timur"],
    highlight:
      "Untuk kebutuhan di Pamulang, layanan dibahas dan dikerjakan dari workshop Pondok Petir, Bojongsari, bukan cabang di Pamulang. Sertakan lebar jalan masuk, lokasi pemasangan, dan foto area untuk merencanakan kunjungan.",
    propertyContext:
      "Kawasan Pamulang berbatasan langsung dengan Bojongsari sehingga banyak permintaan pemasangan kanopi carport untuk mobil keluarga, penggantian pagar besi lama yang keropos, serta penambahan tralis jendela pada rumah cluster baru.",
    popularProjects: [
      "Penggantian atap kanopi lama bocor ke Alderon RS / Twinwall agar lebih adem dan senyap",
      "Pagar minimalis besi hollow galvanis kombinasi woodplank atau plat untuk perumahan Pamulang 1 & 2",
      "Pintu pengaman kasa nyamuk dan tralis jendela kusen aluminium",
      "Las panggilan perbaikan roda pagar sliding, engsel patah, dan penguatan rangka teras",
    ],
    localTip:
      "Untuk area Pamulang 1, Pamulang 2, dan Pondok Benda, kirimkan foto bukaan depan dan info lebar gang/jalan masuk agar armada pengiriman dan jadwal survei dari workshop Pondok Petir bisa disesuaikan.",
  },
  bsd: {
    name: "BSD",
    slug: "bsd",
    description:
      "Melayani kawasan BSD City, Serpong, dan Tangerang Selatan. Spesialis kanopi minimalis, pagar modern, railing tangga, dan tralis untuk hunian cluster di BSD.",
    areas: ["BSD City", "Serpong", "Serpong Utara", "Alam Sutera", "Gading Serpong", "Foresta", "The Zora", "Bintaro"],
    highlight:
      "Jika lokasi berada di cluster BSD, informasikan aturan akses pekerja, jam kerja yang diizinkan, dan izin pengiriman sebelum menjadwalkan survei.",
    propertyContext:
      "Hunian modern di cluster BSD City dan Serpong umumnya mengutamakan garis desain minimalis yang bersih, finishing cat halus (hitam doff, abu-abu industrial, atau putih), serta atap kanopi yang serasi dengan fasad rumah.",
    popularProjects: [
      "Kanopi minimalis rangka besi hollow 40×80 / 50×100 + atap Alderon Twinwall atau Solarflat",
      "Railing tangga, railing balkon, dan pagar stainless steel grade 304 finishing hairline/kilap",
      "Pintu pengaman tralis modern dan kanopi void belakang rumah untuk area jemur",
      "Kusen aluminium dan pintu kasa nyamuk untuk rumah baru serah terima developer",
    ],
    localTip:
      "Sebagian besar cluster di BSD memiliki jam operasional tukang (biasanya Senin–Sabtu 08.00–17.00) dan surat izin kerja lingkungan. Sampaikan aturan cluster Anda saat konsultasi agar jadwal instalasi berjalan lancar.",
  },
  ciputat: {
    name: "Ciputat",
    slug: "ciputat",
    description:
      "Layanan jasa las untuk wilayah Ciputat, Ciputat Timur, Sawah Baru, Pisangan, dan sekitarnya. Dari perbaikan las ringan hingga pembuatan kanopi dan pagar baru.",
    areas: ["Ciputat", "Ciputat Timur", "Pisangan", "Sawah Baru", "Jombang", "Serua", "Rempoa", "Cirendeu"],
    highlight:
      "Kirim alamat lengkap dan foto bagian yang akan dibuat atau diperbaiki di Ciputat; jadwal kunjungan dari workshop Pondok Petir perlu dikonfirmasi.",
    propertyContext:
      "Area Ciputat dan Ciputat Timur memiliki kombinasi perumahan lama, townhouse modern, serta area komersial dan kost mahasiswa di sekitar Cirendeu dan Pisangan yang membutuhkan konstruksi besi fungsional dan tahan lama.",
    popularProjects: [
      "Pagar besi hollow minimalis hemat ruang (model sliding dan lipat untuk jalan townhouse)",
      "Kanopi baja ringan dan besi hollow untuk carport rumah maupun parkiran motor kost",
      "Tralis jendela besi nako dan pintu pengaman dobel",
      "Servis las panggilan untuk pagar rumah yang turun, rel bengkok, atau engsel patah",
    ],
    localTip:
      "Untuk townhouse atau jalan satu mobil di area Ciputat dan Rempoa, informasikan kondisi parkir kendaraan saat mengirim alamat agar tim menyiapkan metode bongkar muat yang aman.",
  },
  "jakarta-selatan": {
    name: "Jakarta Selatan",
    slug: "jakarta-selatan",
    description:
      "Bengkel las profesional melayani seluruh Jakarta Selatan: Pasar Minggu, Lebak Bulus, Cilandak, Jagakarsa, Kebayoran, Pondok Indah, Mampang, Tebet, Setiabudi, dan Pancoran.",
    areas: ["Pasar Minggu", "Lebak Bulus", "Cilandak", "Jagakarsa", "Kebayoran Lama", "Kebayoran Baru", "Pondok Indah", "Mampang Prapatan", "Tebet", "Pancoran"],
    highlight:
      "Untuk lokasi Jakarta Selatan, bahas akses kendaraan, parkir, dan ketentuan kerja bangunan. Waktu kunjungan bergantung pada alamat serta ketersediaan jadwal.",
    propertyContext:
      "Proyek residensial di Jakarta Selatan — terutama Jagakarsa, Cilandak, Lebak Bulus, hingga Kebayoran — sering membutuhkan pengerjaan custom berpresisi tinggi seperti pagar kombinasi plat laser cutting, kanopi bentang lebar, dan tangga besi industrial.",
    popularProjects: [
      "Pagar besi hollow tebal kombinasi woodplank GRC atau plat laser cutting custom",
      "Kanopi carport dua mobil dengan rangka besi hollow galvanis double frame + Alderon Twinwall",
      "Tangga besi rebah/putar, railing tangga minimalis, dan railing balkon lantai 2",
      "Renovasi pagar rumah, kanopi teras belakang, dan kusen pintu aluminium",
    ],
    localTip:
      "Area Jagakarsa, Cilandak, dan Lebak Bulus berdekatan dengan akses selatan dari Depok. Sertakan detail akses jalan, aturan jam kerja RT/cluster, dan kebutuhan pembongkaran lama bila ada.",
  },
  bogor: {
    name: "Bogor",
    slug: "bogor",
    description:
      "Jasa las di Bogor Kota, Bogor Barat, Bogor Timur, Bogor Utara, Bogor Selatan, Cibinong, dan sekitarnya. Melayani rumah, ruko, dan proyek komersial.",
    areas: ["Bogor Kota", "Bogor Barat", "Bogor Timur", "Bogor Utara", "Bogor Selatan", "Cibinong", "Cileungsi", "Tajur", "Dramaga", "Ciomas"],
    highlight:
      "Untuk alamat Bogor, sertakan kecamatan dan pin lokasi agar jangkauan kunjungan, biaya pengiriman, serta kebutuhan survei dapat dikonfirmasi.",
    propertyContext:
      "Curah hujan tinggi di wilayah Bogor membuat pemilihan atap kanopi peredam suara (seperti Alderon Twinwall atau spandek pasir), jalur talang air yang lega, serta cat dasar antikarat pada besi hollow menjadi faktor utama.",
    popularProjects: [
      "Kanopi tahan hujan deras dengan kemiringan ideal, talang air, dan atap Alderon Twinwall",
      "Pagar besi hollow galvanis dengan lapisan epoxy antikarat untuk kelembapan tinggi",
      "Tralis pengaman jendela dan pintu belakang rumah",
      "Railing tangga, tangga akses toren air, dan kanopi area jemur belakang",
    ],
    localTip:
      "Karena curah hujan di Bogor cukup tinggi, pastikan saat konsultasi Anda menanyakan spesifikasi talang air, arah buangan air, dan pelapisan cat antikarat di setiap titik sambungan las.",
  },
  bekasi: {
    name: "Bekasi",
    slug: "bekasi",
    description:
      "Bengkel las untuk kebutuhan rumah dan ruko di Bekasi Kota, Bekasi Barat, Bekasi Timur, Bekasi Selatan, Bekasi Utara, Pondok Gede, Jatiasih, dan sekitarnya.",
    areas: ["Bekasi Kota", "Bekasi Barat", "Bekasi Timur", "Bekasi Selatan", "Bekasi Utara", "Pondok Gede", "Jatiasih", "Bantar Gebang", "Rawalumbu", "Jatisampurna"],
    highlight:
      "Untuk alamat Bekasi, konfirmasikan kelayakan kunjungan dari workshop Pondok Petir sebelum menetapkan jadwal. Cantumkan jenis pekerjaan dan kebutuhan akses lokasi.",
    propertyContext:
      "Suhu siang hari yang cukup terik di kawasan Bekasi membuat pemilik rumah di Jatiasih, Pondok Gede, dan Bekasi Selatan banyak mencari kanopi peredam panas seperti Alderon Twinwall serta pagar besi minimalis tahan cuaca.",
    popularProjects: [
      "Kanopi carport penahan panas rangka besi hollow galvanis + Alderon Twinwall",
      "Pagar besi minimalis tinggi dengan kombinasi plat atau woodplank untuk privasi",
      "Pemasangan tralis jendela rumah baru dan pintu kasa nyamuk",
      "Pembuatan rangka besi custom untuk ruko, gudang kecil, dan tangga servis",
    ],
    localTip:
      "Untuk proyek di wilayah Bekasi, pengiriman dan pemasangan dijadwalkan sekaligus dalam satu kunjungan terencana dari workshop Pondok Petir agar efisien.",
  },
  tangerang: {
    name: "Tangerang",
    slug: "tangerang",
    description:
      "Layanan jasa las lengkap untuk Tangerang Kota, Ciledug, Karawaci, Cipondoh, Pinang, dan sekitarnya. Spesialis pagar dan kanopi minimalis.",
    areas: ["Tangerang Kota", "Ciledug", "Karawaci", "Cipondoh", "Pinang", "Batuceper", "Neglasari", "Benda", "Larangan", "Periuk"],
    highlight:
      "Sebutkan alamat dan kecamatan di Tangerang agar lokasi tidak tertukar dengan Tangerang Selatan; biaya serta jadwal survei perlu disepakati.",
    propertyContext:
      "Permintaan konstruksi besi di kawasan Ciledug, Karang Tengah, Larangan, dan Karawaci umumnya mencakup kanopi carport untuk rumah perumahan, pagar sliding hemat lahan, serta railing tangga untuk rumah 2 lantai.",
    popularProjects: [
      "Kanopi baja ringan dan besi hollow untuk teras dan garasi rumah",
      "Pagar besi hollow galvanis model sliding dan lipat",
      "Tralis jendela minimalis dan pintu pengaman",
      "Railing tangga, balkon lantai atas, dan kusen pintu aluminium",
    ],
    localTip:
      "Cantumkan kecamatan lengkap dan pin Google Maps saat menghubungi kami agar jadwal kunjungan survei dan perhitungan logistik dari Bojongsari lebih cepat dikonfirmasi.",
  },
  sawangan: {
    name: "Sawangan",
    slug: "sawangan",
    description:
      "Jasa las area Sawangan, Pengasinan, Bedahan, Kedaung, Cinangka, dan Pasir Putih — berdekatan dengan workshop utama kami di Bojongsari, Depok.",
    areas: ["Sawangan Baru", "Sawangan Lama", "Pengasinan", "Bedahan", "Kedaung", "Cinangka", "Pasir Putih"],
    highlight:
      "Workshop berada di Pondok Petir, Bojongsari. Untuk perbaikan di Sawangan, kirim foto kerusakan dan tanyakan jadwal yang tersedia; kedatangan hari yang sama tidak dijanjikan.",
    propertyContext:
      "Pertumbuhan pesat perumahan dan cluster baru di koridor Sawangan, Pengasinan, dan Cinangka mendorong tingginya kebutuhan paket kanopi carport, pagar depan rumah, tralis jendela, serta kanopi dapur/area cuci belakang.",
    popularProjects: [
      "Paket rumah baru: kanopi carport Alderon/spandek + pagar minimalis + tralis jendela",
      "Kanopi belakang rumah (area cuci & jemur) dengan atap polycarbonate atau kombinasi transparan",
      "Pintu pengaman kasa nyamuk dan kusen aluminium",
      "Las panggilan untuk perbaikan pagar, engsel pintu, dan penambahan dudukan toren air",
    ],
    localTip:
      "Untuk pemilik rumah baru di cluster sekitar Sawangan dan Pengasinan, Anda bisa menggabungkan survei kanopi, pagar, dan tralis sekaligus agar dimensi, warna cat, dan jadwal pasang selaras.",
  },
  parung: {
    name: "Parung",
    slug: "parung",
    description:
      "Melayani jasa las di Parung, Kemang, Ciseeng, Bojong Gede, Tajur Halang, dan Gunung Sindur. Kanopi, pagar, dan tralis dengan spesifikasi transparan.",
    areas: ["Parung", "Kemang", "Ciseeng", "Bojong Gede", "Tajur Halang", "Gunung Sindur", "Rumpin"],
    highlight:
      "Untuk kebutuhan di Parung dan sekitarnya, kirim pin lokasi serta ukuran awal. Biaya mengikuti spesifikasi, akses, dan hasil survei, bukan tarif wilayah yang seragam.",
    propertyContext:
      "Rumah dengan halaman cukup luas di Parung, Gunung Sindur, dan Bojong Gede sering membutuhkan pagar keliling/gerbang lebar yang kokoh serta kanopi teras bentang lebar untuk kendaraan maupun usaha rumahan.",
    popularProjects: [
      "Gerbang dan pagar besi hollow tebal untuk bukaan halaman lebar",
      "Kanopi rangka besi hollow + spandek pasir atau baja ringan + galvalum",
      "Tralis pengaman jendela dan pintu belakang rumah",
      "Tangga besi akses dak, railing balkon, dan pekerjaan las panggilan",
    ],
    localTip:
      "Sertakan perkiraan panjang pagar atau luas kanopi serta foto akses jalan menuju lokasi di Parung/Gunung Sindur agar estimasi material dan jadwal survei dapat disiapkan lebih cepat.",
  },
  cinere: {
    name: "Cinere",
    slug: "cinere",
    description:
      "Jasa las khusus area Cinere, Limo, Gandul, dan Pangkalan Jati. Melayani perumahan dan cluster di kawasan Cinere hingga perbatasan Jakarta Selatan.",
    areas: ["Cinere", "Limo", "Gandul", "Pangkalan Jati", "Pangkalan Jati Baru", "Meruyung", "Krukut"],
    highlight:
      "Jika lokasi di Cinere memiliki aturan perumahan, sampaikan izin pekerja dan jam bongkar muat sebelum menjadwalkan pemasangan.",
    propertyContext:
      "Kawasan Cinere, Gandul, dan Pangkalan Jati banyak diisi hunian keluarga 2 lantai dan cluster menengah atas yang membutuhkan finishing rapi pada pagar minimalis modern, kanopi Alderon Twinwall, serta railing tangga/balkon.",
    popularProjects: [
      "Kanopi minimalis rangka besi hollow galvanis + Alderon Twinwall / Solarflat",
      "Pagar besi minimalis kombinasi woodplank, plat laser cutting, atau stainless steel",
      "Railing tangga dan balkon modern untuk rumah 2 lantai",
      "Renovasi pagar lama, ganti roda sliding, dan perbaikan atap kanopi bocor",
    ],
    localTip:
      "Bila rumah berada di perumahan berpintu gerbang/satpam di Cinere atau Pangkalan Jati, beri tahu syarat izin kerja dan jam operasional tukang saat konfirmasi jadwal pasang.",
  },
};

const sampleEstimates = [
  { name: "Kanopi Hollow + Spandek / Pasir", range: "Rp 280.000 – Rp 380.000 / m²" },
  { name: "Kanopi Baja Ringan / Hollow + Alderon", range: "Rp 400.000 – Rp 680.000 / m²" },
  { name: "Pagar Besi Hollow Minimalis", range: "Rp 250.000 – Rp 350.000 / m²" },
  { name: "Pagar Kombinasi Woodplank / Laser Cutting", range: "Rp 350.000 – Rp 750.000 / m²" },
  { name: "Railing Tangga / Balkon & Tralis", range: "Dikonfirmasi sesuai motif & ukuran" },
];

function LocationPage() {
  const { locationSlug = "" } = useParams();
  const location = locationSlug.startsWith("jasa-las-") ? locationSlug.slice(9) : "";
  const data = Object.prototype.hasOwnProperty.call(locationData, location) ? locationData[location] : null;

  if (!data) return <Navigate to="/" />;

  const handleWhatsApp = () => {
    trackWhatsAppClick(`location_${data.slug}`);
    window.open(
      `https://wa.me/6281212154019?text=Halo, saya dari ${data.name} ingin konsultasi jasa las`,
      "_blank"
    );
  };

  const title = `Bengkel & Jasa Las ${data.name} — Kanopi, Pagar, Tralis | Indian Jaya`;
  const metaDesc = `Bengkel las melayani ${data.name} untuk kanopi, pagar minimalis, tralis & stainless dari workshop Pondok Petir. Cek estimasi & jadwal survei via WA 0812-1215-4019.`;

  const localGallery = [
    { src: kanopi1, alt: `Contoh pemasangan kanopi besi hollow di area ${data.name}`, caption: `Kanopi Area ${data.name}` },
    { src: pagar1, alt: `Pagar besi hollow minimalis untuk rumah di ${data.name}`, caption: "Pagar Hollow Minimalis" },
    { src: teralis1, alt: `Tralis jendela minimalis pesanan pelanggan ${data.name}`, caption: "Tralis Jendela & Pintu" },
    { src: tangga1, alt: `Railing tangga besi dan stainless proyek ${data.name}`, caption: "Tangga & Railing" },
  ];

  const localFaqs = [
    {
      q: `Di mana lokasi workshop Indian Jaya Las yang melayani ${data.name}?`,
      a: `Workshop kami berada di JL. Bambu Kuning RT 006 RW 001, Pondok Petir, Bojongsari, Kota Depok. Seluruh fabrikasi kanopi, pagar, tralis, dan railing dikerjakan di workshop tersebut lalu dikirim dan dipasang ke lokasi Anda di ${data.name}.`,
    },
    {
      q: `Bagaimana cara memesan jasa las atau survei lokasi di ${data.name}?`,
      a: `Hubungi WhatsApp 081212154019 dengan mengirimkan foto area, perkiraan ukuran awal, model yang diinginkan, dan pin lokasi di ${data.name}. Setelah kisaran awal cocok, kami menjadwalkan survei pengukuran.`,
    },
    {
      q: `Apakah melayani perbaikan las panggilan di wilayah ${data.name}?`,
      a: `Ya, untuk perbaikan pagar turun, ganti roda/rel sliding, engsel patah, atau perbaikan rangka kanopi di ${data.name}, kirimkan foto kerusakan dan alamat terlebih dahulu agar kelayakan kunjungan dan biaya dapat dikonfirmasi.`,
    },
  ];

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={metaDesc} />
        <meta
          name="keywords"
          content={`bengkel las ${data.name.toLowerCase()}, jasa las ${data.name.toLowerCase()}, tukang las ${data.name.toLowerCase()}, las kanopi ${data.name.toLowerCase()}, las pagar ${data.name.toLowerCase()}`}
        />
        <link rel="canonical" href={`https://indianjayalas.com/jasa-las-${data.slug}`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:url" content={`https://indianjayalas.com/jasa-las-${data.slug}`} />
        <meta property="og:image" content="https://indianjayalas.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:type" content="website" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content={title} />
        <meta property="twitter:description" content={metaDesc} />
        <meta property="twitter:image" content="https://indianjayalas.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Indian Jaya Las",
            description: metaDesc,
            areaServed: {
              "@type": "City",
              name: data.name,
            },
            address: {
              "@type": "PostalAddress",
              streetAddress: "JL. Bambu Kuning RT 006 RW 001",
              addressLocality: "Pondok Petir, Bojongsari",
              addressRegion: "Kota Depok",
              postalCode: "16516",
              addressCountry: "ID",
            },
            telephone: "+6281212154019",
            url: `https://indianjayalas.com/jasa-las-${data.slug}`,
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `Jasa Las di ${data.name}`,
              itemListElement: [
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Las Kanopi" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Las Pagar" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Las Tralis" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Las Stainless" } },
                { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tangga & Railing Besi" } },
              ],
            },
          })}
        </script>
      </Helmet>

      <DefaultNavbar
        brand="Indian Jaya Las"
        routes={[
          { name: "Beranda", route: "/" },
          { name: "Las Kanopi", route: "/las-kanopi" },
          { name: "Las Pagar", route: "/las-pagar" },
          { name: "Las Tralis", route: "/las-tralis" },
          { name: "Las Stainless", route: "/las-stainless" },
          { name: "Blog", route: "/blog" },
        ]}
        action={{
          type: "external",
          route: "https://wa.me/6281212154019",
          label: "Hubungi Kami",
          color: "primary",
        }}
        sticky
      />

      <MKBox component="main" id="main-content">
        <Breadcrumb
          items={[
            { name: "Beranda", path: "/", url: "https://indianjayalas.com/" },
            {
              name: `Jasa Las ${data.name}`,
              path: `/jasa-las-${data.slug}`,
              url: `https://indianjayalas.com/jasa-las-${data.slug}`,
            },
          ]}
        />

        {/* Hero */}
        <MKBox
          minHeight="44vh"
          width="100%"
          sx={{
            background: "linear-gradient(135deg, #141516 0%, #262A2B 58%, #6B1125 100%)",
            borderBottom: "4px solid #A41D39",
            display: "grid",
            placeItems: "center",
            py: 6,
          }}
        >
          <Container>
            <Grid container justifyContent="center">
              <Grid item xs={12} lg={9} textAlign="center">
                <MKTypography
                  variant="h1"
                  color="white"
                  mb={1}
                  sx={{ fontSize: { xs: "2rem", md: "3rem" } }}
                >
                  Jasa Las Profesional di {data.name}
                </MKTypography>
                <MKTypography variant="h6" color="white" mt={1} mb={3} opacity={0.9}>
                  Kanopi, Pagar, Tralis, Railing &amp; Stainless — Konfirmasi Spesifikasi dan Jadwal
                </MKTypography>
                <MKButton color="success" size="large" onClick={handleWhatsApp}>
                  Konsultasi untuk Area {data.name}
                </MKButton>
              </Grid>
            </Grid>
          </Container>
        </MKBox>

        <Card sx={{ p: { xs: 2, md: 4 }, mx: { xs: 2, lg: 3 }, mt: -4, mb: 4 }}>
          <Container>
            {/* Deskripsi Unik & Konteks Lokal */}
            <MKBox py={4}>
              <MKTypography variant="h2" mb={2}>
                Layanan Bengkel Las untuk {data.name} dari Workshop Pondok Petir
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={2}>
                {data.description}
              </MKTypography>
              <MKTypography variant="body1" color="text" mb={2}>
                {data.propertyContext}
              </MKTypography>
              <MKBox
                p={2.5}
                my={2.5}
                sx={{
                  backgroundColor: "#F7F8F9",
                  borderLeft: "4px solid #A41D39",
                  borderRadius: "2.5px",
                }}
              >
                <MKTypography variant="body1" color="text" fontWeight="bold" mb={1}>
                  {data.highlight}
                </MKTypography>
                <MKTypography variant="body2" color="text">
                  {data.localTip}
                </MKTypography>
              </MKBox>
            </MKBox>

            {/* Pekerjaan Populer di Kota Ini */}
            <MKBox py={2}>
              <MKTypography variant="h3" mb={2}>
                Jenis Pekerjaan Las yang Sering Dipesan di {data.name}
              </MKTypography>
              <MKBox component="ul" sx={{ pl: 3, mb: 3 }}>
                {data.popularProjects.map((item) => (
                  <li key={item}>
                    <MKTypography variant="body1" color="text" mb={1}>
                      {item}
                    </MKTypography>
                  </li>
                ))}
              </MKBox>
            </MKBox>

            {/* Area Coverage */}
            <MKBox py={3}>
              <MKTypography variant="h3" mb={2}>
                Jangkauan Wilayah di {data.name}
              </MKTypography>
              <Grid container spacing={1.5}>
                {data.areas.map((area) => (
                  <Grid item xs={6} md={3} key={area}>
                    <MKBox
                      p={1.25}
                      sx={{
                        backgroundColor: "#F7F8F9",
                        border: "1px solid #E2E5EA",
                        borderRadius: "2.5px",
                      }}
                    >
                      <MKTypography variant="body2" color="text" fontWeight="medium">
                        ✓ {area}
                      </MKTypography>
                    </MKBox>
                  </Grid>
                ))}
              </Grid>
            </MKBox>

            {/* Kisaran Estimasi */}
            <MKBox py={3}>
              <MKTypography variant="h3" mb={2}>
                Kisaran Estimasi Biaya Jasa Las di {data.name}
              </MKTypography>
              <MKBox sx={{ overflowX: "auto", mb: 2 }}>
                <MKBox
                  component="table"
                  width="100%"
                  sx={{
                    borderCollapse: "collapse",
                    border: "1px solid #D6D9DE",
                    "& th, & td": {
                      border: "1px solid #D6D9DE",
                      p: 1.5,
                      textAlign: "left",
                      fontSize: "0.92rem",
                    },
                    "& th": { backgroundColor: "#F7F8F9", fontWeight: 700, color: "#141516" },
                  }}
                >
                  <thead>
                    <tr>
                      <th>Layanan</th>
                      <th>Kisaran Estimasi Awal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleEstimates.map((row) => (
                      <tr key={row.name}>
                        <td>{row.name}</td>
                        <td><strong>{row.range}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </MKBox>
              </MKBox>
              <MKTypography variant="body2" color="text">
                Lihat rincian satuan m² vs meter lari dan gunakan kalkulator simulasi di{" "}
                <Link to="/blog/harga-jasa-las-terbaru-2026">
                  panduan biaya las besi 2026
                </Link>
                .
              </MKTypography>
            </MKBox>

            {/* Galeri Hasil Kerja */}
            <ProjectGallery
              title={`Dokumentasi Pekerjaan untuk Pelanggan ${data.name} & Sekitarnya`}
              subtitle="Foto hasil fabrikasi dan pemasangan dari workshop Indian Jaya Las di Pondok Petir, Bojongsari."
              items={localGallery}
            />

            {/* Layanan */}
            <MKBox py={3}>
              <MKTypography variant="h3" mb={2}>
                Pilih Layanan Spesifik untuk Area {data.name}
              </MKTypography>
              <Grid container spacing={2}>
                {[
                  { to: "/las-kanopi", title: "Las Kanopi", desc: "Kanopi baja ringan, besi hollow, atap Alderon RS/Twinwall & spandek" },
                  { to: "/las-pagar", title: "Las Pagar", desc: "Pagar minimalis hollow galvanis, sliding, woodplank & laser cutting" },
                  { to: "/las-tralis", title: "Las Tralis", desc: "Tralis jendela & pintu pengaman custom berbagai motif" },
                  { to: "/las-stainless", title: "Las Stainless", desc: "Pagar, railing tangga & balkon stainless grade 201 / 304" },
                  { to: "/las-railing-tangga", title: "Tangga & Railing", desc: "Tangga besi rebah, tangga putar, dan railing balkon modern" },
                  { to: "/kusen-aluminium", title: "Kusen Aluminium", desc: "Kusen pintu, jendela aluminium & pintu kasa nyamuk" },
                  { to: "/las-panggilan", title: "Las Panggilan", desc: "Perbaikan engsel pagar turun, roda sliding macet & rangka kanopi" },
                ].map((svc) => (
                  <Grid item xs={12} md={6} key={svc.to}>
                    <MKBox
                      component={Link}
                      to={svc.to}
                      sx={{
                        display: "block",
                        p: 2,
                        border: "1px solid #D6D9DE",
                        borderRadius: "2.5px",
                        textDecoration: "none",
                        "&:hover": { borderColor: "#A41D39", backgroundColor: "#F7F8F9" },
                      }}
                    >
                      <MKTypography variant="h5" color="info">
                        {svc.title} →
                      </MKTypography>
                      <MKTypography variant="body2" color="text">
                        {svc.desc}
                      </MKTypography>
                    </MKBox>
                  </Grid>
                ))}
              </Grid>
            </MKBox>

            {/* FAQ Lokal */}
            <FaqSection title={`Pertanyaan Umum Jasa Las ${data.name}`} items={localFaqs} />

            {/* CTA */}
            <MKBox bgColor="dark" borderRadius="md" p={4} mt={4} textAlign="center">
              <MKTypography variant="h4" color="white" mb={2}>
                Butuh Jasa Las di {data.name}?
              </MKTypography>
              <MKTypography variant="body1" color="white" opacity={0.9} mb={3}>
                Kirim ukuran awal, foto area, model yang diinginkan, serta alamat. Konfirmasikan
                biaya dan jadwal survei sebelum memesan.
              </MKTypography>
              <MKButton color="primary" size="large" onClick={handleWhatsApp}>
                WhatsApp Sekarang
              </MKButton>
            </MKBox>

            {/* Area Layanan Lain */}
            <MKBox py={4} mt={4}>
              <MKTypography variant="h3" mb={2}>
                Area Layanan Lainnya
              </MKTypography>
              <Grid container spacing={2}>
                {Object.values(locationData)
                  .filter((loc) => loc.slug !== data.slug)
                  .map((loc) => (
                    <Grid item xs={6} md={3} key={loc.slug}>
                      <MKTypography
                        component={Link}
                        to={`/jasa-las-${loc.slug}`}
                        color="info"
                        variant="body2"
                      >
                        Bengkel Las {loc.name}
                      </MKTypography>
                    </Grid>
                  ))}
              </Grid>
            </MKBox>
          </Container>
        </Card>

        <MKBox mt={6}>
          <DefaultFooter content={footerRoutes} />
        </MKBox>

        {/* Floating WhatsApp */}
        <MKBox
          position="fixed"
          bottom="20px"
          right={{ xs: "20px", lg: "40px" }}
          zIndex="1000"
          sx={{ cursor: "pointer", borderRadius: "50%" }}
          onClick={handleWhatsApp}
        >
          <img
            src="/wa.png"
            alt="WhatsApp"
            width="60"
            height="60"
            loading="lazy"
            decoding="async"
            style={{ width: "60px", height: "60px" }}
          />
        </MKBox>
      </MKBox>
    </>
  );
}

export { locationData };
export default LocationPage;
