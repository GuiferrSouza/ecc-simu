// Structural calculation (teaching model)
// Simply supported beam, rectangular section, central point load, no self-weight.

const SECTION_WIDTH = 0.15;   // m (15 cm)
const ELASTIC_MODULUS = 30e9; // Pa (E = 30 GPa)

// Moment of inertia of the rectangular section: I = b·h³/12
// H in cm -> converted to m
function inertia(H) {
  return SECTION_WIDTH * (H / 100) ** 3 / 12;
}

// Theoretical elastic deflection: PL³/(48EI)
// L in m, P in kN, H in cm -> returns mm
function calculateDeflection(L, P, H) {
  const I = inertia(H);
  return P * 1000 * L ** 3 / (48 * ELASTIC_MODULUS * I) * 1000;
}
