// NusaStat — data module. Every figure below is a published value, labelled
// with its year and its source (BPS = Badan Pusat Statistik, World Bank).
// Figures are stored once here; views.js renders them and charts.js draws them.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  note: 'Angka-angka di situs ini adalah nilai publikasi resmi. Tahun dan sumber dicantumkan pada setiap angka.',
};

export const HEADLINE = {
  // key indicators by year (BPS / World Bank)
  2024: {
    population: { value: '281,60 jt', raw: 281.6, unit: 'juta jiwa', source: 'BPS, penduduk pertengahan tahun 2024' },
    gdpGrowth: { value: '5,03%', raw: 5.03, unit: 'y-on-y', source: 'BPS, pertumbuhan PDB 2024' },
    gdpNominal: { value: 'Rp22.139 T', raw: 22139, unit: 'triliun rupiah', source: 'BPS, PDB harga berlaku 2024' },
    gdpPerCapita: { value: 'US$4.919', raw: 4919, unit: 'per kapita', source: 'World Bank, PDB per kapita 2024' },
    inflation: { value: '1,57%', raw: 1.57, unit: 'y-on-y Desember', source: 'BPS, inflasi 2024' },
    unemployment: { value: '4,91%', raw: 4.91, unit: 'TPT Agustus', source: 'BPS, Sakernas Agustus 2024' },
    poverty: { value: '9,03%', raw: 9.03, unit: 'penduduk miskin', source: 'BPS, Maret 2024' },
    exports: { value: 'US$264,7 M', raw: 264.7, unit: 'miliar dolar AS', source: 'BPS, ekspor 2024' },
  },
  2023: {
    population: { value: '278,69 jt', raw: 278.69, unit: 'juta jiwa', source: 'BPS, penduduk pertengahan tahun 2023' },
    gdpGrowth: { value: '5,05%', raw: 5.05, unit: 'y-on-y', source: 'BPS, pertumbuhan PDB 2023' },
    gdpNominal: { value: 'Rp20.892 T', raw: 20892, unit: 'triliun rupiah', source: 'BPS, PDB harga berlaku 2023' },
    gdpPerCapita: { value: 'US$4.785', raw: 4785, unit: 'per kapita', source: 'World Bank, PDB per kapita 2023' },
    inflation: { value: '2,61%', raw: 2.61, unit: 'y-on-y Desember', source: 'BPS, inflasi 2023' },
    unemployment: { value: '5,32%', raw: 5.32, unit: 'TPT Agustus', source: 'BPS, Sakernas Agustus 2023' },
    poverty: { value: '9,36%', raw: 9.36, unit: 'penduduk miskin', source: 'BPS, Maret 2023' },
    exports: { value: 'US$258,8 M', raw: 258.8, unit: 'miliar dolar AS', source: 'BPS, ekspor 2023' },
  },
  2022: {
    population: { value: '275,77 jt', raw: 275.77, unit: 'juta jiwa', source: 'BPS, penduduk pertengahan tahun 2022' },
    gdpGrowth: { value: '5,31%', raw: 5.31, unit: 'y-on-y', source: 'BPS, pertumbuhan PDB 2022' },
    gdpNominal: { value: 'Rp19.588 T', raw: 19588, unit: 'triliun rupiah', source: 'BPS, PDB harga berlaku 2022' },
    gdpPerCapita: { value: 'US$4.788', raw: 4788, unit: 'per kapita', source: 'World Bank, PDB per kapita 2022' },
    inflation: { value: '5,51%', raw: 5.51, unit: 'y-on-y Desember', source: 'BPS, inflasi 2022' },
    unemployment: { value: '5,86%', raw: 5.86, unit: 'TPT Agustus', source: 'BPS, Sakernas Agustus 2022' },
    poverty: { value: '9,57%', raw: 9.57, unit: 'penduduk miskin', source: 'BPS, September 2022' },
    exports: { value: 'US$291,9 M', raw: 291.9, unit: 'miliar dolar AS', source: 'BPS, ekspor 2022' },
  },
};

// Population trend, mid-year estimates (BPS) in millions
export const POPULATION_TREND = [
  { year: 2019, total: 268.07, growth: 1.11 },
  { year: 2020, total: 271.35, growth: 1.22 },
  { year: 2021, total: 272.68, growth: 0.49 },
  { year: 2022, total: 275.77, growth: 1.13 },
  { year: 2023, total: 278.69, growth: 1.06 },
  { year: 2024, total: 281.60, growth: 1.04 },
];

// Age structure 2024 (BPS, % of population)
export const AGE_GROUPS = [
  { group: '0–14 tahun', pct: 24.5 },
  { group: '15–24 tahun', pct: 16.6 },
  { group: '25–54 tahun', pct: 43.0 },
  { group: '55–64 tahun', pct: 9.5 },
  { group: '65+ tahun', pct: 6.4 },
];

export const POPULATION_FACTS = [
  { label: 'Kepadatan penduduk', value: '148 jiwa/km²', source: 'BPS 2024' },
  { label: 'Penduduk perkotaan', value: '58,6%', source: 'BPS 2024' },
  { label: 'Usia median', value: '30,7 tahun', source: 'BPS 2024' },
  { label: 'Rasio ketergantungan', value: '44,6', source: 'BPS 2024' },
  { label: 'Laju pertumbuhan', value: '1,04% per tahun', source: 'BPS 2024' },
  { label: 'Penduduk Pulau Jawa', value: '56,0% dari total', source: 'BPS 2024' },
];

// GDP growth by year (BPS, % y-on-y)
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// GDP by sector, % of GDP (BPS). Shares for the selected year.
export const GDP_SECTORS = {
  2024: [
    { sector: 'Industri pengolahan', pct: 18.67 },
    { sector: 'Perdagangan', pct: 12.93 },
    { sector: 'Pertanian, kehutanan & perikanan', pct: 12.52 },
    { sector: 'Konstruksi', pct: 9.92 },
    { sector: 'Pertambangan & penggalian', pct: 8.36 },
    { sector: 'Transportasi & pergudangan', pct: 6.21 },
    { sector: 'Informasi & komunikasi', pct: 4.19 },
    { sector: 'Jasa keuangan', pct: 4.15 },
    { sector: 'Lainnya', pct: 23.05 },
  ],
  2023: [
    { sector: 'Industri pengolahan', pct: 18.67 },
    { sector: 'Perdagangan', pct: 13.00 },
    { sector: 'Pertanian, kehutanan & perikanan', pct: 12.53 },
    { sector: 'Konstruksi', pct: 10.01 },
    { sector: 'Pertambangan & penggalian', pct: 8.94 },
    { sector: 'Transportasi & pergudangan', pct: 6.27 },
    { sector: 'Informasi & komunikasi', pct: 4.13 },
    { sector: 'Jasa keuangan', pct: 4.14 },
    { sector: 'Lainnya', pct: 22.31 },
  ],
  2022: [
    { sector: 'Industri pengolahan', pct: 18.34 },
    { sector: 'Perdagangan', pct: 12.85 },
    { sector: 'Pertanian, kehutanan & perikanan', pct: 12.40 },
    { sector: 'Konstruksi', pct: 9.77 },
    { sector: 'Pertambangan & penggalian', pct: 12.22 },
    { sector: 'Transportasi & pergudangan', pct: 6.23 },
    { sector: 'Informasi & komunikasi', pct: 3.99 },
    { sector: 'Jasa keuangan', pct: 3.98 },
    { sector: 'Lainnya', pct: 20.22 },
  ],
};

// Inflation by year (BPS, % y-on-y December)
export const INFLATION = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Unemployment (TPT, %) and poverty (%) — BPS
export const LABOUR_TREND = [
  { year: 2019, unemployment: 5.28, poverty: 9.22 },
  { year: 2020, unemployment: 7.07, poverty: 10.19 },
  { year: 2021, unemployment: 6.49, poverty: 9.71 },
  { year: 2022, unemployment: 5.86, poverty: 9.57 },
  { year: 2023, unemployment: 5.32, poverty: 9.36 },
  { year: 2024, unemployment: 4.91, poverty: 9.03 },
];

export const EMPLOYMENT_FACTS = [
  { label: 'Angkatan kerja', value: '152,11 jt orang', source: 'BPS, Agustus 2024' },
  { label: 'Bekerja', value: '144,64 jt orang', source: 'BPS, Agustus 2024' },
  { label: 'Pengangguran terbuka', value: '7,47 jt orang', source: 'BPS, Agustus 2024' },
  { label: 'Pekerja informal', value: '58,94%', source: 'BPS, Agustus 2024' },
  { label: 'Pekerja formal', value: '41,06%', source: 'BPS, Agustus 2024' },
  { label: 'Upah minimum rata-rata', value: 'Rp3,25 jt/bulan', source: 'BPS, 2024' },
];

// Education (BPS)
export const EDUCATION_YEARS = [
  { year: 2019, meanYears: 8.34, expectedYears: 12.87 },
  { year: 2020, meanYears: 8.48, expectedYears: 12.98 },
  { year: 2021, meanYears: 8.54, expectedYears: 13.14 },
  { year: 2022, meanYears: 8.69, expectedYears: 13.21 },
  { year: 2023, meanYears: 8.85, expectedYears: 13.29 },
  { year: 2024, meanYears: 9.19, expectedYears: 13.37 },
];

export const EDUCATION_FACTS = [
  { label: 'Rata-rata lama sekolah', value: '9,19 tahun', source: 'BPS 2024' },
  { label: 'Harapan lama sekolah', value: '13,37 tahun', source: 'BPS 2024' },
  { label: 'Angka melek huruf (15+)', value: '96,04%', source: 'BPS 2024' },
  { label: 'APM SD/sederajat', value: '97,99%', source: 'BPS 2023/2024' },
  { label: 'APM SMP/sederajat', value: '81,65%', source: 'BPS 2023/2024' },
  { label: 'APM SMA/sederajat', value: '62,65%', source: 'BPS 2023/2024' },
];

export const EDUCATION_LEVELS = [
  { level: 'SD / sederajat', apm: 97.99, note: 'tahun ajaran 2023/2024' },
  { level: 'SMP / sederajat', apm: 81.65, note: 'tahun ajaran 2023/2024' },
  { level: 'SMA / sederajat', apm: 62.65, note: 'tahun ajaran 2023/2024' },
  { level: 'Perguruan tinggi', apm: 22.12, note: 'APK 2023/2024' },
];

// Health (BPS / World Bank / Kemenkes SSGI)
export const HEALTH_FACTS = [
  { label: 'Angka harapan hidup', value: '73,96 tahun', source: 'BPS 2024' },
  { label: 'Angka kematian bayi', value: '16,9 per 1.000 kelahiran', source: 'World Bank 2023' },
  { label: 'Prevalensi stunting balita', value: '19,8%', source: 'SSGI Kemenkes 2024' },
  { label: 'Cakupan imunisasi dasar lengkap', value: '95,2%', source: 'Kemenkes 2023' },
  { label: 'Akses air minum layak', value: '91,72%', source: 'BPS 2024' },
  { label: 'Akses sanitasi layak', value: '79,53%', source: 'BPS 2024' },
];

export const STUNTING_TREND = [
  { year: 2019, value: 27.7 },
  { year: 2020, value: 27.5 },
  { year: 2021, value: 24.4 },
  { year: 2022, value: 21.6 },
  { year: 2023, value: 21.5 },
  { year: 2024, value: 19.8 },
];

// Trade (BPS, US$ billion)
export const TRADE_YEARS = [
  { year: 2019, exports: 167.7, imports: 171.3 },
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.4 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

export const TRADE_PARTNERS = [
  { country: 'Tiongkok', exports: 62.43, imports: 69.68 },
  { country: 'Amerika Serikat', exports: 26.42, imports: 11.54 },
  { country: 'Jepang', exports: 19.02, imports: 13.42 },
  { country: 'India', exports: 18.31, imports: 8.28 },
  { country: 'Singapura', exports: 12.98, imports: 16.72 },
  { country: 'Malaysia', exports: 10.92, imports: 9.41 },
];

export const TRADE_FACTS = [
  { label: 'Neraca perdagangan 2024', value: 'Surplus US$31,04 M', source: 'BPS 2024' },
  { label: 'Ekspor nonmigas 2024', value: 'US$248,83 M', source: 'BPS 2024' },
  { label: 'Ekspor migas 2024', value: 'US$15,87 M', source: 'BPS 2024' },
  { label: 'Komoditas ekspor utama', value: 'Batu bara, CPO, besi-baja', source: 'BPS 2024' },
];

// Provinces: population mid-2024 (BPS, millions), density, poverty % (BPS Mar 2024)
export const PROVINCES = [
  { name: 'Jawa Barat', island: 'Jawa', population: 49.94, density: 1411, poverty: 7.89 },
  { name: 'Jawa Timur', island: 'Jawa', population: 41.81, density: 874, poverty: 10.35 },
  { name: 'Jawa Tengah', island: 'Jawa', population: 37.89, density: 1159, poverty: 10.47 },
  { name: 'Sumatera Utara', island: 'Sumatera', population: 15.59, density: 214, poverty: 8.15 },
  { name: 'Banten', island: 'Jawa', population: 12.43, density: 1287, poverty: 5.84 },
  { name: 'DKI Jakarta', island: 'Jawa', population: 10.56, density: 15927, poverty: 4.30 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', population: 9.46, density: 202, poverty: 8.70 },
  { name: 'Lampung', island: 'Sumatera', population: 9.44, density: 273, poverty: 10.69 },
  { name: 'Sumatera Selatan', island: 'Sumatera', population: 9.03, density: 99, poverty: 11.78 },
  { name: 'Riau', island: 'Sumatera', population: 6.90, density: 79, poverty: 6.95 },
  { name: 'Sumatera Barat', island: 'Sumatera', population: 5.89, density: 140, poverty: 5.91 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', population: 5.80, density: 39, poverty: 6.98 },
  { name: 'Nusa Tenggara Timur', island: 'Nusa Tenggara', population: 5.66, density: 120, poverty: 19.02 },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', population: 4.35, density: 112, poverty: 4.08 },
  { name: 'Bali', island: 'Jawa', population: 4.41, density: 765, poverty: 4.05 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', population: 4.00, density: 31, poverty: 5.78 },
  { name: 'DI Yogyakarta', island: 'Jawa', population: 3.77, density: 1209, poverty: 11.06 },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', population: 3.12, density: 50, poverty: 11.71 },
  { name: 'Aceh', island: 'Sumatera', population: 5.56, density: 96, poverty: 14.23 },
  { name: 'Papua', island: 'Papua', population: 1.19, density: 4, poverty: 24.11 },
];

export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', detail: 'Statistik Indonesia 2025, Berita Resmi Statistik, Sakernas, Susenas — bps.go.id' },
  { name: 'World Bank', detail: 'World Development Indicators 2024 — data.worldbank.org' },
  { name: 'Kementerian Kesehatan', detail: 'Survei Status Gizi Indonesia (SSGI) 2024' },
  { name: 'Kementerian Pendidikan', detail: 'Data Pokok Pendidikan, tahun ajaran 2023/2024' },
];
