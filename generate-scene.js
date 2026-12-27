/**
 * Procedural SVG scene generator for the GitHub profile README.
 *
 * Run with: node scripts/generate-scene.js
 * Output:   assets/observatory.svg
 *
 * The README itself cannot execute JavaScript. This script generates an SVG
 * asset at build time; SVG-native SMIL animations run when GitHub renders it.
 */
const fs = require("node:fs");
const path = require("node:path");

const W = 960;
const H = 360;

const pixel = (x, y, color, size = 4) =>
  `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${color}"/>`;

const stars = Array.from({ length: 70 }, (_, i) => {
  const x = (i * 137 + 29) % W;
  const y = (i * 71 + 17) % 285;
  const s = i % 9 === 0 ? 4 : 2;
  const delay = ((i * 17) % 40) / 10;
  return `<g>${pixel(x, y, i % 3 ? "#bba8e8" : "#e8d4ff", s)}
    <animate attributeName="opacity" values=".25;1;.25"
      dur="${2 + (i % 4) * 0.6}s" begin="${delay}s" repeatCount="indefinite"/>
  </g>`;
}).join("");

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <linearGradient id="night" x2="0" y2="1">
    <stop stop-color="#11142e"/><stop offset="1" stop-color="#29214d"/>
  </linearGradient>
  <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/>
    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#night)"/>
${stars}
<!-- Observatory window -->
<rect x="550" y="18" width="380" height="270" fill="#17142e" stroke="#8069a9" stroke-width="9"/>
<rect x="563" y="31" width="354" height="244" fill="#27275a"/>
<path d="M740 31V275 M563 153H917" stroke="#927bb8" stroke-width="7"/>
<path d="M576 266Q640 207 684 249Q741 195 782 248Q850 196 906 261V275H576Z" fill="#171a3a"/>
<!-- Chalkboard: commutative square -->
<rect x="22" y="32" width="355" height="220" fill="#182a32" stroke="#8b6cae" stroke-width="8"/>
<g font-family="monospace" fill="#d1b9ef" font-size="17">
  <text x="43" y="69">CATEGORY THEORY</text>
  <text x="54" y="112">A  ───→  B</text><text x="54" y="142">│        │</text>
  <text x="54" y="172">↓        ↓</text><text x="54" y="202">C  ───→  D</text>
  <text x="252" y="112">∞</text><text x="252" y="148">HoTT</text>
  <text x="252" y="184">Type : Type</text>
</g>
<!-- Pixel books -->
${Array.from({length: 8}, (_,i) => {
  const colors = ["#8c658d","#b07a69","#526f8c","#806caa","#b18b62","#607c77"];
  const x = 35 + i*24, height = 35 + (i*13)%27;
  return `<rect x="${x}" y="${260-height}" width="20" height="${height}" fill="${colors[i%colors.length]}"/>`;
}).join("")}
<!-- Desk and terminal -->
<rect y="300" width="${W}" height="60" fill="#392d4c"/>
<rect y="299" width="${W}" height="8" fill="#b27b78"/>
<rect x="350" y="207" width="190" height="104" fill="#090f1d" stroke="#9a80bc" stroke-width="6"/>
<rect x="360" y="217" width="170" height="78" fill="#142536"/>
<g font-family="monospace" font-size="13" fill="#a9e0c7">
  <text x="373" y="239">lean&gt; #check</text><text x="373" y="259">CategoryTheory</text>
  <text x="373" y="279">theorem := by</text>
  <rect x="474" y="269" width="7" height="13" fill="#a9e0c7">
    <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/>
  </rect>
</g>
<!-- Pixel cat -->
<g transform="translate(250 275)" fill="#d6d1e8">
  <rect x="8" y="12" width="48" height="26"/><rect x="8" y="2" width="12" height="14"/>
  <rect x="44" y="2" width="12" height="14"/><rect x="17" y="22" width="5" height="5" fill="#34334d"/>
  <rect x="42" y="22" width="5" height="5" fill="#34334d"/>
  <path d="M54 30q16 -8 14 7" fill="none" stroke="#d6d1e8" stroke-width="6"/>
</g>
<!-- Pixel mathematician -->
<g transform="translate(160 229)">
  <path d="M15 70V36Q15 5 48 5Q81 5 81 36V70Z" fill="#28213f" stroke="#b48bc8" stroke-width="4"/>
  <rect x="34" y="0" width="29" height="25" fill="#d8a9a8"/>
  <path d="M29 5L34 -9L47 -14L67 -7L74 8L65 12L59 1L43 3L35 15Z" fill="#292039"/>
  <rect x="43" y="12" width="4" height="4" fill="#382a46"/><rect x="59" y="12" width="4" height="4" fill="#382a46"/>
</g>
<!-- Rotating hypercube projection -->
<g transform="translate(752 111)" fill="none" stroke="#dfb6ff" stroke-width="3" filter="url(#glow)">
  <path d="M-34 -15L-5 -32L27 -16L-3 1Z M-34 -15V19L-3 37V1 M-3 37L27 18V-16 M-5 -32V1 M-34 -15L-3 1L27 -16"/>
  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="32s" repeatCount="indefinite"/>
</g>
<g fill="#f2d7ff" filter="url(#glow)">
  <path d="M870 55v16m-8 -8h16"><animate attributeName="opacity" values=".2;1;.2" dur="2.5s" repeatCount="indefinite"/></path>
  <circle cx="650" cy="72" r="2"><animate attributeName="opacity" values=".2;1;.2" dur="3s" repeatCount="indefinite"/></circle>
  <circle cx="704" cy="222" r="2"><animate attributeName="opacity" values="1;.2;1" dur="2s" repeatCount="indefinite"/></circle>
</g>
<text x="24" y="345" font-family="monospace" font-size="10" fill="#b8a3d8">MIDNIGHT OBSERVATORY // MATHEMATICAL COMPUTING</text>
</svg>`;

const output = path.join(__dirname, "..", "assets", "observatory.svg");
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, svg, "utf8");
process.stdout.write(`Generated ${output}\\n`);
