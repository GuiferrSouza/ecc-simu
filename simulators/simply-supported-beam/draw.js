// Builds the SVG drawing of the beam

const CENTER_X = 400;
const SPAN_SCALE = 48;              // px per meter of span
const MAX_VISUAL_DEFLECTION = 105;  // visual limit (SVG units)
const EXAGGERATION_FACTOR = 5;      // visual exaggeration of the deformation

// Returns the SVG content (string) for the #drawing group
// L: span (m) | P: load (kN) | H: section height (cm) | D: deflection (mm)
function buildDrawing(L, P, H, D) {
  const s = Math.min(MAX_VISUAL_DEFLECTION, D * EXAGGERATION_FACTOR);
  const a = CENTER_X - L * SPAN_SCALE;
  const b = CENTER_X + L * SPAN_SCALE;
  const w = H * .45;

  const supports = [a, b].map(x => `
    <path d="M${x} ${100 + w / 2} l-20 30 h40 Z" fill="#8296a6" stroke="#17334b"/>
    <path d="M${x - 30} ${132 + w / 2} h60" stroke="#17334b" stroke-width="3"/>`
  ).join('');

  return `${supports}
    <path d="M${a} 100 H${b}" stroke="#8296a6" stroke-dasharray="7 5" stroke-width="2"/>
    <path d="M${a} 100 Q400 ${100 + 2 * s} ${b} 100" fill="none" stroke="#176b9a" stroke-width="${w}"/>
    <path d="M400 22 V${90 + s - w / 2}" stroke="#b62c35" stroke-width="3" marker-end="url(#arrow)"/>
    <text x="418" y="32" fill="#b62c35" font-size="20">${P} kN</text>
    <path d="M${a} 250 v12 H${b} v-12" fill="none" stroke="#17334b"/>
    <text x="400" y="286" text-anchor="middle" font-size="21" fill="#17334b">Vão: ${fmt(L)} m</text>
    <path d="M420 100 V${100 + s}" stroke="#ad7010" stroke-dasharray="4 3"/>
    <text x="430" y="${105 + s / 2}" font-size="15" fill="#925b08">Flecha</text>`;
}
