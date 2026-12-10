// Heading readout of the duck's HUD (see Globe3D.jsx).
const FULL_TURN_DEG = 360;
const HALF_TURN_DEG = 180;
const DEG_PER_RAD = HALF_TURN_DEG / Math.PI;
const ROTATION_DIGITS = 3;
// What the HUD shows before the scene loads (and in the prerendered HTML).
export const INITIAL_READOUT = "000";

/** Rotation in radians as the HUD's three-digit heading, e.g. "047". */
export function headingOf(radians) {
  const degrees = Math.round(radians * DEG_PER_RAD) % FULL_TURN_DEG;
  return String((degrees + FULL_TURN_DEG) % FULL_TURN_DEG).padStart(
    ROTATION_DIGITS,
    "0",
  );
}
