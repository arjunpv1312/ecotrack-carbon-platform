/**
 * carbonCalculations.js
 * Pure calculation utilities for estimating annual CO₂e emissions.
 * All functions are side-effect-free and fully unit-testable.
 *
 * Emission factors sourced from:
 *  - IPCC AR6 (2021)
 *  - CEA India Grid Emission Factor (2022-23): 0.82 kg CO₂/kWh
 *  - ICCT, Our World in Data, UK DEFRA
 */

// ─── Transport ────────────────────────────────────────────────────────────────

/** kg CO₂ per km by vehicle type */
const CAR_FACTORS = {
  petrol:   0.21,
  diesel:   0.17,
  electric: 0.05,  // based on India grid intensity
  none:     0,
};

/**
 * Calculate annual transport CO₂ emissions.
 * @param {Object} t - Transport form data
 * @param {string}  t.carType          - 'petrol' | 'diesel' | 'electric' | 'none'
 * @param {number}  t.weeklyCarKm      - km driven by car per week
 * @param {number}  t.weeklyMotoKm     - km by motorcycle/scooter per week
 * @param {number}  t.weeklyBusKm      - km by bus per week
 * @param {number}  t.weeklyTrainKm    - km by train/metro per week
 * @param {number}  t.shortFlights     - short-haul flights per year (<3 hrs)
 * @param {number}  t.longFlights      - long-haul flights per year (>3 hrs)
 * @returns {number} Annual CO₂e in tonnes
 */
export function calcTransport(t = {}) {
  const carFactor = CAR_FACTORS[t.carType] ?? 0;
  const weeksPerYear = 52;

  const carCO2   = (t.weeklyCarKm   || 0) * carFactor * weeksPerYear / 1000;
  const motoCO2  = (t.weeklyMotoKm  || 0) * 0.103     * weeksPerYear / 1000;
  const busCO2   = (t.weeklyBusKm   || 0) * 0.089     * weeksPerYear / 1000;
  const trainCO2 = (t.weeklyTrainKm || 0) * 0.041     * weeksPerYear / 1000;
  // Per flight: short-haul ≈ 255 kg, long-haul ≈ 1,500 kg (return basis / 2)
  const shortCO2 = (t.shortFlights  || 0) * 0.255;
  const longCO2  = (t.longFlights   || 0) * 1.5;

  return carCO2 + motoCO2 + busCO2 + trainCO2 + shortCO2 + longCO2;
}

// ─── Home Energy ──────────────────────────────────────────────────────────────

/** Renewable energy discount factors */
const RENEWABLE_FACTORS = { none: 1, partial: 0.8, mostly: 0.4 };

/**
 * Calculate annual home energy CO₂ emissions.
 * @param {Object} h - Home form data
 * @param {number}  h.electricityKwh - monthly electricity in kWh
 * @param {number}  h.gasM3          - monthly piped gas in m³
 * @param {number}  h.lpgKg          - monthly LPG in kg
 * @param {string}  h.renewable      - 'none' | 'partial' | 'mostly'
 * @returns {number} Annual CO₂e in tonnes
 */
export function calcHome(h = {}) {
  const renewableDiscount = RENEWABLE_FACTORS[h.renewable] ?? 1;

  const electricCO2 = (h.electricityKwh || 0) * 12 * 0.82  / 1000; // India grid 0.82 kg/kWh
  const gasCO2      = (h.gasM3          || 0) * 12 * 2.04  / 1000; // natural gas 2.04 kg/m³
  const lpgCO2      = (h.lpgKg          || 0) * 12 * 2.983 / 1000; // LPG 2.983 kg/kg

  return (electricCO2 * renewableDiscount) + gasCO2 + lpgCO2;
}

// ─── Food & Diet ──────────────────────────────────────────────────────────────

/** Base annual CO₂ by diet type (tonnes) */
const DIET_BASE = { vegan: 0.5, vegetarian: 0.8, mixed: 1.2, heavy: 2.0 };

/** kg CO₂ per kg of food (IPCC / Poore & Nemecek 2018) */
const MEAT_FACTORS = {
  beef:    27,
  lamb:    39,
  pork:    12,
  chicken:  6.9,
  fish:     6.1,
};

/** Food waste multipliers */
const WASTE_FACTORS = { low: 0.9, medium: 1.0, high: 1.15 };

/**
 * Calculate annual food & diet CO₂ emissions.
 * @param {Object} f - Food form data
 * @param {string}  f.dietType  - 'vegan' | 'vegetarian' | 'mixed' | 'heavy'
 * @param {number}  f.beef      - beef meals per week
 * @param {number}  f.lamb      - lamb meals per week
 * @param {number}  f.pork      - pork meals per week
 * @param {number}  f.chicken   - chicken meals per week
 * @param {number}  f.fish      - fish meals per week
 * @param {string}  f.waste     - 'low' | 'medium' | 'high'
 * @returns {number} Annual CO₂e in tonnes
 */
export function calcFood(f = {}) {
  const base         = DIET_BASE[f.dietType] ?? 1.2;
  const wasteMulti   = WASTE_FACTORS[f.waste] ?? 1.0;
  const portionKg    = 0.2; // ~200 g serving

  const meatCO2 = Object.entries(MEAT_FACTORS).reduce((sum, [key, factor]) => {
    return sum + (f[key] || 0) * portionKg * factor * 52 / 1000;
  }, 0);

  return (base + meatCO2) * wasteMulti;
}

// ─── Shopping & Consumption ───────────────────────────────────────────────────

/** Recycling habit discount factors */
const RECYCLING_FACTORS = { always: 0.85, sometimes: 0.95, never: 1.05 };

/**
 * Calculate annual shopping & consumption CO₂ emissions.
 * @param {Object} s - Shopping form data
 * @param {number}  s.clothing    - new clothing items per year
 * @param {number}  s.electronics - new electronic devices per year
 * @param {number}  s.online      - online orders per month
 * @param {string}  s.recycling   - 'always' | 'sometimes' | 'never'
 * @returns {number} Annual CO₂e in tonnes
 */
export function calcShopping(s = {}) {
  const recycleDiscount = RECYCLING_FACTORS[s.recycling] ?? 0.95;

  const clothingCO2   = (s.clothing    ?? 10) * 0.025; // 25 kg CO₂ per garment
  const electronicsCO2= (s.electronics ?? 1)  * 0.3;   // 300 kg CO₂ per device
  const deliveryCO2   = (s.online      ?? 2)  * 12 * 0.01; // 10 kg CO₂ per order

  return (clothingCO2 + electronicsCO2 + deliveryCO2) * recycleDiscount;
}

// ─── Combined ─────────────────────────────────────────────────────────────────

/**
 * Calculate the total carbon footprint across all categories.
 * @param {Object} formData - Complete form data with transport/home/food/shopping keys
 * @returns {{ transport: number, home: number, food: number, shopping: number, total: number }}
 */
export function calcAll(formData = {}) {
  const transport = calcTransport(formData.transport);
  const home      = calcHome(formData.home);
  const food      = calcFood(formData.food);
  const shopping  = calcShopping(formData.shopping);
  const total     = transport + home + food + shopping;

  return { transport, home, food, shopping, total };
}
