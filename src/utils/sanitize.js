/**
 * sanitize.js
 * Input validation and sanitization utilities.
 * Prevents injection, NaN propagation, and out-of-range values.
 * All functions are pure and unit-testable.
 */

/**
 * Clamp a numeric value within [min, max], defaulting to fallback on NaN.
 * @param {*}      raw      - Raw input value
 * @param {number} min      - Minimum allowed value
 * @param {number} max      - Maximum allowed value
 * @param {number} fallback - Returned when raw is NaN/null/undefined
 * @returns {number}
 */
export function clampNumber(raw, min = 0, max = Infinity, fallback = 0) {
  const n = parseFloat(raw);
  if (!isFinite(n)) return fallback;
  return Math.min(Math.max(n, min), max);
}

/**
 * Validate that a string value is in an allowed set (enum guard).
 * @param {string}   value    - Input string
 * @param {string[]} allowed  - Allowed values
 * @param {string}   fallback - Default when value not in allowed set
 * @returns {string}
 */
export function sanitizeEnum(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}

// ── Per-field validation rules ────────────────────────────────────────────────

const CAR_TYPES     = ['none', 'petrol', 'diesel', 'electric'];
const RENEWABLE     = ['none', 'partial', 'mostly'];
const DIET_TYPES    = ['vegan', 'vegetarian', 'mixed', 'heavy'];
const WASTE_LEVELS  = ['low', 'medium', 'high'];
const RECYCLING     = ['always', 'sometimes', 'never'];

/**
 * Sanitize and validate the full form data object.
 * Returns a clean copy — never mutates the original.
 * @param {Object} raw - Raw form data from user inputs
 * @returns {Object}   - Sanitized form data safe for calculations
 */
export function sanitizeFormData(raw = {}) {
  const t = raw.transport || {};
  const h = raw.home      || {};
  const f = raw.food      || {};
  const s = raw.shopping  || {};

  return {
    transport: {
      carType:       sanitizeEnum(t.carType, CAR_TYPES, 'none'),
      weeklyCarKm:   clampNumber(t.weeklyCarKm,   0, 5000),
      weeklyMotoKm:  clampNumber(t.weeklyMotoKm,  0, 2000),
      weeklyBusKm:   clampNumber(t.weeklyBusKm,   0, 2000),
      weeklyTrainKm: clampNumber(t.weeklyTrainKm, 0, 2000),
      shortFlights:  clampNumber(t.shortFlights,  0, 100),
      longFlights:   clampNumber(t.longFlights,   0, 100),
    },
    home: {
      electricityKwh: clampNumber(h.electricityKwh, 0, 10000),
      gasM3:          clampNumber(h.gasM3,           0, 5000),
      lpgKg:          clampNumber(h.lpgKg,           0, 500),
      renewable:      sanitizeEnum(h.renewable, RENEWABLE, 'none'),
    },
    food: {
      dietType: sanitizeEnum(f.dietType, DIET_TYPES, 'mixed'),
      beef:     clampNumber(f.beef,    0, 21),
      lamb:     clampNumber(f.lamb,    0, 21),
      pork:     clampNumber(f.pork,    0, 21),
      chicken:  clampNumber(f.chicken, 0, 21),
      fish:     clampNumber(f.fish,    0, 21),
      waste:    sanitizeEnum(f.waste, WASTE_LEVELS, 'medium'),
    },
    shopping: {
      clothing:    clampNumber(s.clothing,    0, 1000),
      electronics: clampNumber(s.electronics, 0, 100),
      online:      clampNumber(s.online,      0, 1000),
      recycling:   sanitizeEnum(s.recycling, RECYCLING, 'sometimes'),
    },
  };
}
