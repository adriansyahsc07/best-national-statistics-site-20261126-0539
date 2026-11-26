// NusaStat — charts module. Hand-coded canvas charts, no libraries, no network.
// One job: draw a labelled bar chart or line chart into a <canvas> and keep it
// crisp on high-DPI screens. Callers pass plain arrays of {label, value}.

const INK = '#1d2b36';
const MUTED = '#5d6d7a';
const GRID = '#dfe6ea';
const TEAL = '#0e7a6d';
const AMBER = '#e09a1f';
const CORAL = '#c65a3a';
const BLUE = '#2f6fb2';

function setupCanvas(canvas, cssHeight) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 640;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(cssHeight * dpr);
  canvas.style.height = `${cssHeight}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, cssHeight);
  return { ctx, width, height: cssHeight };
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function drawAxes(ctx, width, height, max, min, unit, pad) {
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = min + ((max - min) * i) / steps;
    const y = pad.top + (height - pad.top - pad.bottom) * (1 - i / steps);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    const label = unit === '%' ? `${v.toFixed(v % 1 ? 1 : 0)}%` : v.toFixed(v % 1 ? 1 : 0);
    ctx.textAlign = 'right';
    ctx.fillText(label, pad.left - 8, y + 4);
  }
}

export function drawBarChart(canvas, points, options = {}) {
  const height = options.height || 280;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { top: 26, right: 12, bottom: 34, left: 52 };
  const values = points.map((p) => p.value);
  const min = options.min !== undefined ? options.min : Math.min(0, ...values);
  const max = niceMax(Math.max(...values) * 1.08);
  drawAxes(ctx, width, height, max, min, options.unit || '', pad);
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const slot = plotW / points.length;
  const barW = Math.min(56, slot * 0.62);
  points.forEach((p, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const h = ((p.value - min) / (max - min)) * plotH;
    const y = pad.top + plotH - h;
    ctx.fillStyle = p.color || (i % 2 ? TEAL : BLUE);
    ctx.beginPath();
    ctx.roundRect(x, y, barW, h, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    const shown = options.format ? options.format(p.value) : p.value.toFixed(1);
    ctx.fillText(shown, x + barW / 2, y - 6);
    ctx.fillStyle = MUTED;
    ctx.font = '11px system-ui, sans-serif';
    const label = p.label.length > 14 ? p.label.slice(0, 13) + '…' : p.label;
    ctx.fillText(label, x + barW / 2, height - 12);
  });
}

export function drawLineChart(canvas, series, options = {}) {
  const height = options.height || 280;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { top: 26, right: 16, bottom: 34, left: 52 };
  const all = series.flatMap((s) => s.points.map((p) => p.value));
  const min = options.min !== undefined ? options.min : Math.min(0, ...all);
  const max = niceMax(Math.max(...all) * 1.08);
  drawAxes(ctx, width, height, max, min, options.unit || '', pad);
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const labels = series[0].points.map((p) => p.label);
  const xAt = (i) => pad.left + (plotW * i) / Math.max(1, labels.length - 1);
  const yAt = (v) => pad.top + plotH * (1 - (v - min) / (max - min));
  series.forEach((s) => {
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    s.points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
      else ctx.lineTo(xAt(i), yAt(p.value));
    });
    ctx.stroke();
    ctx.fillStyle = s.color;
    s.points.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(xAt(i), yAt(p.value), 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      const shown = options.format ? options.format(p.value) : p.value.toFixed(1);
      ctx.fillText(shown, xAt(i), yAt(p.value) - 10);
      ctx.fillStyle = s.color;
    });
  });
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  labels.forEach((label, i) => ctx.fillText(label, xAt(i), height - 12));
  // Legend
  let lx = pad.left;
  ctx.textAlign = 'left';
  series.forEach((s) => {
    ctx.fillStyle = s.color;
    ctx.fillRect(lx, 6, 14, 4);
    ctx.fillStyle = INK;
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(s.name, lx + 20, 12);
    lx += 20 + ctx.measureText(s.name).width + 22;
  });
}

export const PALETTE = { TEAL, AMBER, CORAL, BLUE, INK, MUTED };
