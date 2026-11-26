// NusaStat — views module. One job: turn the data in data.js into pages.
// Each view returns HTML and a mount() that draws its charts and wires its
// controls, so every button, selector and search box on screen really works.

import {
  AGE_GROUPS, EDUCATION_FACTS, EDUCATION_LEVELS, EDUCATION_YEARS, EMPLOYMENT_FACTS,
  GDP_GROWTH, GDP_SECTORS, HEADLINE, HEALTH_FACTS, INFLATION, LABOUR_TREND, META,
  POPULATION_FACTS, POPULATION_TREND, PROVINCES, SOURCES, STUNTING_TREND, TRADE_FACTS,
  TRADE_PARTNERS, TRADE_YEARS,
} from './data.js';
import { PALETTE, drawBarChart, drawLineChart } from './charts.js';

const fmt = (n, d = 2) => n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });

function kpiCards(year) {
  const h = HEADLINE[year];
  const cards = [
    ['Penduduk', h.population],
    ['Pertumbuhan PDB', h.gdpGrowth],
    ['PDB nominal', h.gdpNominal],
    ['Inflasi', h.inflation],
    ['Pengangguran (TPT)', h.unemployment],
    ['Kemiskinan', h.poverty],
    ['Ekspor', h.exports],
    ['PDB per kapita', h.gdpPerCapita],
  ];
  return cards.map(([label, f]) => `
    <article class="kpi">
      <div class="kpi-label">${label}</div>
      <div class="kpi-value">${f.value}</div>
      <div class="kpi-unit">${f.unit}</div>
      <div class="kpi-source">${f.source}</div>
    </article>`).join('');
}

function factTable(facts) {
  return `<table class="facts"><tbody>${facts.map((f) => `
    <tr><th scope="row">${f.label}</th><td>${f.value}</td><td class="src">${f.source}</td></tr>`).join('')}
  </tbody></table>`;
}

function yearSelect(id, years, selected) {
  return `<label class="control">Tahun
    <select id="${id}">${years.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('')}</select>
  </label>`;
}

export const views = {
  overview: {
    title: 'Ringkasan',
    html() {
      return `
      <section class="hero">
        <p class="eyebrow">Statistik Nasional · Indonesia</p>
        <h1>Indonesia dalam angka</h1>
        <p class="lede">Indikator utama penduduk, ekonomi, ketenagakerjaan, pendidikan,
        kesehatan, dan perdagangan — dari publikasi resmi BPS dan World Bank, dengan tahun
        dan sumber pada setiap angka.</p>
        <div class="hero-controls">
          ${yearSelect('ov-year', [2024, 2023, 2022], 2024)}
          <span class="hint">Pilih tahun untuk memperbarui semua kartu indikator.</span>
        </div>
      </section>
      <section class="kpi-grid" id="ov-kpis">${kpiCards(2024)}</section>
      <section class="panel">
        <div class="panel-head">
          <h2>Pertumbuhan penduduk 2019–2024</h2>
          <div class="toggle" role="group" aria-label="Metrik penduduk">
            <button type="button" data-metric="total" class="active">Jumlah penduduk</button>
            <button type="button" data-metric="growth">Laju pertumbuhan</button>
          </div>
        </div>
        <canvas id="ov-pop-chart" aria-label="Grafik tren penduduk"></canvas>
        <p class="caption">Juta jiwa, estimasi pertengahan tahun. Sumber: BPS, 2019–2024.</p>
      </section>
      <section class="panel">
        <h2>Jelajahi berdasarkan tema</h2>
        <div class="theme-grid">
          <a class="theme" href="#/population"><strong>Penduduk</strong><span>283,5 juta jiwa di 2024 — World Bank; 281,60 juta — BPS</span></a>
          <a class="theme" href="#/economy"><strong>Ekonomi</strong><span>PDB tumbuh 5,03% pada 2024</span></a>
          <a class="theme" href="#/employment"><strong>Ketenagakerjaan</strong><span>Pengangguran 4,91%, kemiskinan 9,03%</span></a>
          <a class="theme" href="#/education"><strong>Pendidikan</strong><span>Rata-rata lama sekolah 9,19 tahun</span></a>
          <a class="theme" href="#/health"><strong>Kesehatan</strong><span>Harapan hidup 73,96 tahun</span></a>
          <a class="theme" href="#/trade"><strong>Perdagangan</strong><span>Ekspor US$264,7 miliar, surplus US$31,0 miliar</span></a>
          <a class="theme" href="#/regions"><strong>Daerah</strong><span>20 provinsi, dari Jawa Barat sampai Papua</span></a>
        </div>
      </section>
      <p class="footnote">Terakhir diperbarui: ${META.updated}. ${META.note}</p>`;
    },
    mount() {
      let metric = 'total';
      const draw = () => {
        const points = POPULATION_TREND.map((r) => ({
          label: String(r.year),
          value: metric === 'total' ? r.total : r.growth,
          color: metric === 'total' ? PALETTE.TEAL : PALETTE.AMBER,
        }));
        drawBarChart(document.getElementById('ov-pop-chart'), points, {
          unit: metric === 'total' ? ' jt' : '%',
          format: (v) => (metric === 'total' ? v.toFixed(1) : `${v.toFixed(2)}%`),
        });
      };
      draw();
      document.querySelectorAll('.toggle button').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.toggle button').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          metric = btn.dataset.metric;
          draw();
        });
      });
      document.getElementById('ov-year').addEventListener('change', (e) => {
        document.getElementById('ov-kpis').innerHTML = kpiCards(Number(e.target.value));
      });
    },
  },

  population: {
    title: 'Penduduk',
    html() {
      return `
      <section class="page-head">
        <h1>Penduduk</h1>
        <p class="lede">Indonesia berpenduduk <strong>281,60 juta jiwa</strong> pada pertengahan 2024
        (BPS) — negara terpadat keempat di dunia. Lebih dari separuh penduduk tinggal di Pulau Jawa.</p>
      </section>
      <section class="panel">
        <div class="panel-head">
          <h2>Tren penduduk 2019–2024</h2>
          <div class="toggle" role="group" aria-label="Metrik penduduk">
            <button type="button" data-metric="total" class="active">Jumlah (juta jiwa)</button>
            <button type="button" data-metric="growth">Pertumbuhan (%)</button>
          </div>
        </div>
        <canvas id="pop-chart"></canvas>
        <p class="caption">Estimasi pertengahan tahun. Sumber: BPS, Statistik Indonesia 2019–2024.</p>
      </section>
      <section class="panel">
        <h2>Struktur umur 2024</h2>
        <canvas id="age-chart"></canvas>
        <p class="caption">Persen dari total penduduk. Sumber: BPS 2024. Bonus demografi: 69,1% penduduk berusia produktif (15–64 tahun).</p>
      </section>
      <section class="panel"><h2>Fakta penduduk</h2>${factTable(POPULATION_FACTS)}</section>`;
    },
    mount() {
      let metric = 'total';
      const drawPop = () => {
        drawBarChart(document.getElementById('pop-chart'), POPULATION_TREND.map((r) => ({
          label: String(r.year),
          value: metric === 'total' ? r.total : r.growth,
          color: metric === 'total' ? PALETTE.TEAL : PALETTE.AMBER,
        })), {
          unit: metric === 'total' ? ' jt' : '%',
          format: (v) => (metric === 'total' ? v.toFixed(1) : `${v.toFixed(2)}%`),
        });
      };
      drawPop();
      drawBarChart(document.getElementById('age-chart'), AGE_GROUPS.map((g) => ({
        label: g.group, value: g.pct, color: PALETTE.BLUE,
      })), { unit: '%', format: (v) => `${v.toFixed(1)}%` });
      document.querySelectorAll('.toggle button').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.toggle button').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          metric = btn.dataset.metric;
          drawPop();
        });
      });
    },
  },

  economy: {
    title: 'Ekonomi',
    html() {
      return `
      <section class="page-head">
        <h1>Ekonomi</h1>
        <p class="lede">PDB Indonesia mencapai <strong>Rp22.139 triliun</strong> pada 2024 dan tumbuh
        <strong>5,03%</strong>. Industri pengolahan tetap menjadi penyumbang terbesar, diikuti perdagangan dan pertanian.</p>
      </section>
      <section class="panel">
        <h2>Pertumbuhan PDB 2019–2024</h2>
        <canvas id="gdp-chart"></canvas>
        <p class="caption">Persen, year-on-year. Sumber: BPS. Kontraksi 2020 mencerminkan pandemi COVID-19.</p>
      </section>
      <section class="panel">
        <div class="panel-head">
          <h2>PDB menurut lapangan usaha</h2>
          ${yearSelect('eco-year', [2024, 2023, 2022], 2024)}
        </div>
        <canvas id="sector-chart"></canvas>
        <p class="caption">Persen dari PDB harga berlaku. Sumber: BPS <span id="sector-year-label">2024</span>.</p>
      </section>
      <section class="panel">
        <h2>Inflasi 2019–2024</h2>
        <canvas id="inf-chart"></canvas>
        <p class="caption">Persen, year-on-year Desember. Sumber: BPS. Inflasi 2024 sebesar 1,57% — terendah dalam enam tahun terakhir.</p>
      </section>`;
    },
    mount() {
      drawLineChart(document.getElementById('gdp-chart'), [{
        name: 'Pertumbuhan PDB (%)', color: PALETTE.TEAL,
        points: GDP_GROWTH.map((r) => ({ label: String(r.year), value: r.value })),
      }], { unit: '%', min: -3, format: (v) => `${v.toFixed(2)}%` });
      const drawSectors = (year) => {
        drawBarChart(document.getElementById('sector-chart'), GDP_SECTORS[year].map((s) => ({
          label: s.sector, value: s.pct, color: PALETTE.TEAL,
        })), { unit: '%', format: (v) => `${v.toFixed(2)}%` });
        document.getElementById('sector-year-label').textContent = year;
      };
      drawSectors(2024);
      document.getElementById('eco-year').addEventListener('change', (e) => drawSectors(Number(e.target.value)));
      drawLineChart(document.getElementById('inf-chart'), [{
        name: 'Inflasi (%)', color: PALETTE.CORAL,
        points: INFLATION.map((r) => ({ label: String(r.year), value: r.value })),
      }], { unit: '%', min: 0, format: (v) => `${v.toFixed(2)}%` });
    },
  },

  employment: {
    title: 'Ketenagakerjaan',
    html() {
      return `
      <section class="page-head">
        <h1>Ketenagakerjaan</h1>
        <p class="lede">Tingkat pengangguran terbuka turun ke <strong>4,91%</strong> pada Agustus 2024,
        terendah sejak 2019, sementara kemiskinan menyentuh <strong>9,03%</strong> pada Maret 2024.</p>
      </section>
      <section class="panel">
        <div class="panel-head">
          <h2>Pengangguran dan kemiskinan 2019–2024</h2>
          <div class="toggle" role="group" aria-label="Metrik ketenagakerjaan">
            <button type="button" data-metric="both" class="active">Keduanya</button>
            <button type="button" data-metric="unemployment">Pengangguran saja</button>
            <button type="button" data-metric="poverty">Kemiskinan saja</button>
          </div>
        </div>
        <canvas id="lab-chart"></canvas>
        <p class="caption">Persen. Pengangguran: TPT Agustus tiap tahun; kemiskinan: Maret (2020: September). Sumber: BPS.</p>
      </section>
      <section class="panel"><h2>Angkatan kerja</h2>${factTable(EMPLOYMENT_FACTS)}</section>`;
    },
    mount() {
      let metric = 'both';
      const draw = () => {
        const series = [];
        if (metric !== 'poverty') series.push({
          name: 'Pengangguran (TPT, %)', color: PALETTE.CORAL,
          points: LABOUR_TREND.map((r) => ({ label: String(r.year), value: r.unemployment })),
        });
        if (metric !== 'unemployment') series.push({
          name: 'Kemiskinan (%)', color: PALETTE.TEAL,
          points: LABOUR_TREND.map((r) => ({ label: String(r.year), value: r.poverty })),
        });
        drawLineChart(document.getElementById('lab-chart'), series, {
          unit: '%', min: 0, format: (v) => `${v.toFixed(2)}%`,
        });
      };
      draw();
      document.querySelectorAll('.toggle button').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.toggle button').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          metric = btn.dataset.metric;
          draw();
        });
      });
    },
  },

  education: {
    title: 'Pendidikan',
    html() {
      return `
      <section class="page-head">
        <h1>Pendidikan</h1>
        <p class="lede">Rata-rata lama sekolah penduduk 25 tahun ke atas mencapai <strong>9,19 tahun</strong>
        pada 2024, dan harapan lama sekolah <strong>13,37 tahun</strong> — keduanya tertinggi sepanjang sejarah pencatatan BPS.</p>
      </section>
      <section class="panel">
        <h2>Lama sekolah 2019–2024</h2>
        <canvas id="edu-chart"></canvas>
        <p class="caption">Tahun. Rata-rata lama sekolah (penduduk 25+) dan harapan lama sekolah (usia 7 tahun). Sumber: BPS.</p>
      </section>
      <section class="panel">
        <h2>Partisipasi sekolah</h2>
        <table class="facts"><thead><tr><th>Jenjang</th><th>Angka partisipasi</th><th class="src">Keterangan</th></tr></thead><tbody>
        ${EDUCATION_LEVELS.map((e) => `<tr><th scope="row">${e.level}</th><td>${fmt(e.apm)}%</td><td class="src">${e.note}</td></tr>`).join('')}
        </tbody></table>
      </section>
      <section class="panel"><h2>Fakta pendidikan</h2>${factTable(EDUCATION_FACTS)}</section>`;
    },
    mount() {
      drawLineChart(document.getElementById('edu-chart'), [
        {
          name: 'Rata-rata lama sekolah', color: PALETTE.TEAL,
          points: EDUCATION_YEARS.map((r) => ({ label: String(r.year), value: r.meanYears })),
        },
        {
          name: 'Harapan lama sekolah', color: PALETTE.AMBER,
          points: EDUCATION_YEARS.map((r) => ({ label: String(r.year), value: r.expectedYears })),
        },
      ], { unit: ' thn', min: 0, format: (v) => v.toFixed(2) });
    },
  },

  health: {
    title: 'Kesehatan',
    html() {
      return `
      <section class="page-head">
        <h1>Kesehatan</h1>
        <p class="lede">Angka harapan hidup mencapai <strong>73,96 tahun</strong> pada 2024, dan
        prevalensi stunting balita turun ke <strong>19,8%</strong> — penurunan hampir delapan poin dalam lima tahun.</p>
      </section>
      <section class="panel">
        <h2>Stunting balita 2019–2024</h2>
        <canvas id="stunt-chart"></canvas>
        <p class="caption">Persen balita. Sumber: SSGI Kemenkes 2019–2024. Target nasional 2024: 14%.</p>
      </section>
      <section class="panel"><h2>Indikator kesehatan</h2>${factTable(HEALTH_FACTS)}</section>`;
    },
    mount() {
      drawBarChart(document.getElementById('stunt-chart'), STUNTING_TREND.map((r) => ({
        label: String(r.year), value: r.value, color: PALETTE.CORAL,
      })), { unit: '%', format: (v) => `${v.toFixed(1)}%` });
    },
  },

  trade: {
    title: 'Perdagangan',
    html() {
      return `
      <section class="page-head">
        <h1>Perdagangan</h1>
        <p class="lede">Ekspor 2024 mencapai <strong>US$264,7 miliar</strong> melawan impor
        <strong>US$233,7 miliar</strong> — surplus <strong>US$31,0 miliar</strong>, tahun kelima berturut-turut surplus.</p>
      </section>
      <section class="panel">
        <h2>Ekspor dan impor 2019–2024</h2>
        <canvas id="trade-chart"></canvas>
        <p class="caption">Miliar dolar AS. Sumber: BPS. Tahun 2022 mencatat ekspor tertinggi: US$291,9 miliar.</p>
      </section>
      <section class="panel">
        <h2>Mitra dagang utama 2024</h2>
        <table class="facts"><thead><tr><th>Negara</th><th>Ekspor (US$ M)</th><th>Impor (US$ M)</th></tr></thead><tbody>
        ${TRADE_PARTNERS.map((p) => `<tr><th scope="row">${p.country}</th><td>${fmt(p.exports)}</td><td>${fmt(p.imports)}</td></tr>`).join('')}
        </tbody></table>
        <p class="caption">Miliar dolar AS. Sumber: BPS 2024.</p>
      </section>
      <section class="panel"><h2>Fakta perdagangan</h2>${factTable(TRADE_FACTS)}</section>`;
    },
    mount() {
      drawBarChart(document.getElementById('trade-chart'), TRADE_YEARS.flatMap((r) => [
        { label: `${r.year} ekspor`, value: r.exports, color: PALETTE.TEAL },
        { label: `${r.year} impor`, value: r.imports, color: PALETTE.AMBER },
      ]), { unit: ' M', height: 300, format: (v) => v.toFixed(0) });
    },
  },

  regions: {
    title: 'Daerah',
    html() {
      return `
      <section class="page-head">
        <h1>Daerah</h1>
        <p class="lede">Statistik 20 provinsi terpilih — dari Jawa Barat yang terpadat
        (<strong>49,94 juta jiwa</strong>) hingga Papua yang terluas dan tersebar.</p>
      </section>
      <section class="panel">
        <div class="panel-head">
          <h2>Tabel provinsi</h2>
          <div class="table-controls">
            <label class="control">Pulau
              <select id="reg-island">
                <option value="">Semua pulau</option>
                <option>Jawa</option><option>Sumatera</option><option>Kalimantan</option>
                <option>Sulawesi</option><option>Nusa Tenggara</option><option>Papua</option>
              </select>
            </label>
            <label class="control">Urutkan
              <select id="reg-sort">
                <option value="population">Penduduk terbanyak</option>
                <option value="density">Kepadatan tertinggi</option>
                <option value="poverty">Kemiskinan tertinggi</option>
                <option value="name">Nama A–Z</option>
              </select>
            </label>
            <label class="control search">Cari provinsi
              <input id="reg-search" type="search" placeholder="cth: Jawa Barat" autocomplete="off">
            </label>
          </div>
        </div>
        <div class="table-wrap"><table class="facts" id="reg-table">
          <thead><tr><th>Provinsi</th><th>Pulau</th><th>Penduduk (juta)</th><th>Kepadatan (jiwa/km²)</th><th>Kemiskinan (%)</th></tr></thead>
          <tbody id="reg-body"></tbody>
        </table></div>
        <p class="caption"><span id="reg-count"></span> Penduduk: estimasi pertengahan 2024 (BPS).
        Kemiskinan: Maret 2024 (BPS).</p>
      </section>`;
    },
    mount() {
      const body = document.getElementById('reg-body');
      const count = document.getElementById('reg-count');
      const render = () => {
        const island = document.getElementById('reg-island').value;
        const sort = document.getElementById('reg-sort').value;
        const q = document.getElementById('reg-search').value.trim().toLowerCase();
        let rows = PROVINCES.filter((p) => (!island || p.island === island) && (!q || p.name.toLowerCase().includes(q)));
        const key = { population: 'population', density: 'density', poverty: 'poverty' }[sort];
        rows = [...rows].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name, 'id') : b[key] - a[key]));
        body.innerHTML = rows.length ? rows.map((p) => `
          <tr><th scope="row">${p.name}</th><td>${p.island}</td><td>${fmt(p.population)}</td>
          <td>${p.density.toLocaleString('id-ID')}</td><td>${fmt(p.poverty)}</td></tr>`).join('')
          : '<tr><td colspan="5">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>';
        count.textContent = `Menampilkan ${rows.length} dari ${PROVINCES.length} provinsi. `;
      };
      ['reg-island', 'reg-sort'].forEach((id) => document.getElementById(id).addEventListener('change', render));
      document.getElementById('reg-search').addEventListener('input', render);
      render();
    },
  },

  about: {
    title: 'Tentang & Metodologi',
    html() {
      return `
      <section class="page-head">
        <h1>Tentang &amp; Metodologi</h1>
        <p class="lede">NusaStat adalah situs statistik nasional independen yang menyajikan
        angka-angka resmi Indonesia dalam satu tempat — tanpa perlu mengunduh berkas apa pun.</p>
      </section>
      <section class="panel">
        <h2>Apa yang ditampilkan</h2>
        <p>Setiap halaman menyajikan satu tema: ringkasan indikator utama, penduduk, ekonomi,
        ketenagakerjaan, pendidikan, kesehatan, perdagangan, dan perbandingan antarprovinsi.
        Semua angka diambil dari publikasi resmi dan dicantumkan tahun serta sumbernya di samping angka.</p>
        <h2>Definisi yang dipakai</h2>
        <ul class="defs">
          <li><strong>PDB</strong> — nilai tambah seluruh barang dan jasa yang dihasilkan dalam setahun, harga berlaku (nominal) dan harga konstan (pertumbuhan).</li>
          <li><strong>TPT</strong> — tingkat pengangguran terbuka: penganggur dibagi angkatan kerja, dari Survei Angkatan Kerja Nasional (Sakernas).</li>
          <li><strong>Kemiskinan</strong> — penduduk dengan pengeluaran per kapita di bawah garis kemiskinan, dari Susenas.</li>
          <li><strong>Stunting</strong> — balita dengan tinggi badan di bawah standar usianya, dari Survei Status Gizi Indonesia (SSGI).</li>
          <li><strong>APM / APK</strong> — angka partisipasi murni / kasar: peserta didik pada jenjang tertentu dibanding penduduk usia sekolah jenjang itu.</li>
        </ul>
      </section>
      <section class="panel">
        <h2>Sumber data</h2>
        <table class="facts"><tbody>
        ${SOURCES.map((s) => `<tr><th scope="row">${s.name}</th><td>${s.detail}</td></tr>`).join('')}
        </tbody></table>
        <p class="caption">Angka pada situs ini dibulatkan untuk keterbacaan; nilai persisnya ada pada publikasi sumber.
        Bila suatu angka diperbarui oleh sumbernya, halaman ini mengikuti publikasi terbaru yang dikutip.</p>
      </section>
      <section class="panel">
        <h2>Catatan</h2>
        <p>NusaStat bukan situs resmi pemerintah dan tidak berafiliasi dengan BPS atau lembaga mana pun.
        Situs ini berjalan sepenuhnya luring dari berkas statisnya sendiri dan tidak mengirim data apa pun ke server.
        Dibuat November 2026.</p>
      </section>`;
    },
    mount() {},
  },

  missing: {
    title: 'Tidak ditemukan',
    html() {
      return `<section class="page-head"><h1>Halaman tidak ditemukan</h1>
      <p class="lede">Tautan yang Anda buka tidak ada di NusaStat. <a href="#/">Kembali ke ringkasan</a>.</p></section>`;
    },
    mount() {},
  },
};
