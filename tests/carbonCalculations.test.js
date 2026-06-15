/**
 * Unit tests for carbon calculation utilities.
 * Run with: npm test
 *
 * Tests verify that:
 *  1. Known inputs produce expected outputs
 *  2. Missing / zero inputs default safely
 *  3. Combined totals match sum of parts
 *  4. Renewable and recycling discounts apply correctly
 */

import { describe, it, expect } from 'vitest';
import {
  calcTransport,
  calcHome,
  calcFood,
  calcShopping,
  calcAll,
} from '../src/utils/carbonCalculations.js';

// ─── Transport ────────────────────────────────────────────────────────────────

describe('calcTransport', () => {
  it('returns 0 when all inputs are zero / none', () => {
    expect(calcTransport({ carType: 'none' })).toBe(0);
    expect(calcTransport({})).toBe(0);
  });

  it('calculates petrol car emissions correctly', () => {
    // 100 km/wk × 0.21 kg/km × 52 wk / 1000 = 1.092 t
    const result = calcTransport({ carType: 'petrol', weeklyCarKm: 100 });
    expect(result).toBeCloseTo(1.092, 2);
  });

  it('electric car emits significantly less than petrol', () => {
    const petrol   = calcTransport({ carType: 'petrol',   weeklyCarKm: 100 });
    const electric = calcTransport({ carType: 'electric', weeklyCarKm: 100 });
    expect(electric).toBeLessThan(petrol);
    expect(electric / petrol).toBeCloseTo(0.238, 1); // ~76% lower
  });

  it('adds flight emissions correctly', () => {
    // 1 short flight × 0.255 t + 1 long flight × 1.5 t = 1.755 t
    const result = calcTransport({ shortFlights: 1, longFlights: 1 });
    expect(result).toBeCloseTo(1.755, 3);
  });

  it('combines all transport modes', () => {
    const result = calcTransport({
      carType: 'petrol', weeklyCarKm: 80,
      weeklyMotoKm: 10,
      weeklyBusKm: 20,
      weeklyTrainKm: 15,
      shortFlights: 2,
      longFlights: 1,
    });
    expect(result).toBeGreaterThan(0);
    expect(result).toBeLessThan(10); // sanity upper bound
  });
});

// ─── Home Energy ──────────────────────────────────────────────────────────────

describe('calcHome', () => {
  it('returns 0 for empty inputs', () => {
    expect(calcHome({})).toBe(0);
    expect(calcHome({ electricityKwh: 0, gasM3: 0, lpgKg: 0 })).toBe(0);
  });

  it('calculates electricity emissions correctly', () => {
    // 150 kWh/month × 12 × 0.82 kg/kWh / 1000 = 1.476 t
    const result = calcHome({ electricityKwh: 150 });
    expect(result).toBeCloseTo(1.476, 2);
  });

  it('applies renewable energy discount — partial', () => {
    const base    = calcHome({ electricityKwh: 150, renewable: 'none' });
    const partial = calcHome({ electricityKwh: 150, renewable: 'partial' });
    expect(partial).toBeCloseTo(base * 0.8, 4);
  });

  it('applies renewable energy discount — mostly', () => {
    const base   = calcHome({ electricityKwh: 150, renewable: 'none' });
    const mostly = calcHome({ electricityKwh: 150, renewable: 'mostly' });
    expect(mostly).toBeCloseTo(base * 0.4, 4);
  });

  it('includes LPG emissions', () => {
    // 7 kg/month × 12 × 2.983 / 1000 = 0.250 t
    const result = calcHome({ lpgKg: 7 });
    expect(result).toBeCloseTo(0.250, 2);
  });
});

// ─── Food & Diet ──────────────────────────────────────────────────────────────

describe('calcFood', () => {
  it('vegan diet has lowest base emissions', () => {
    const vegan = calcFood({ dietType: 'vegan',       waste: 'medium' });
    const heavy = calcFood({ dietType: 'heavy',        waste: 'medium' });
    expect(vegan).toBeLessThan(heavy);
  });

  it('beef adds more emissions than chicken per meal', () => {
    const withBeef    = calcFood({ dietType: 'mixed', beef: 1 });
    const withChicken = calcFood({ dietType: 'mixed', chicken: 1 });
    expect(withBeef).toBeGreaterThan(withChicken);
  });

  it('applies food waste multiplier', () => {
    const low  = calcFood({ dietType: 'vegan', waste: 'low' });
    const high = calcFood({ dietType: 'vegan', waste: 'high' });
    expect(high).toBeGreaterThan(low);
    expect(high / low).toBeCloseTo(1.15 / 0.9, 2);
  });

  it('defaults to mixed diet when dietType is missing', () => {
    const result = calcFood({});
    expect(result).toBeCloseTo(1.2, 1); // default mixed × medium waste
  });
});

// ─── Shopping ────────────────────────────────────────────────────────────────

describe('calcShopping', () => {
  it('always-recycle has lower emissions than never-recycle', () => {
    const always = calcShopping({ clothing: 10, electronics: 1, online: 2, recycling: 'always' });
    const never  = calcShopping({ clothing: 10, electronics: 1, online: 2, recycling: 'never' });
    expect(always).toBeLessThan(never);
  });

  it('more clothing items = more emissions', () => {
    const few  = calcShopping({ clothing: 5 });
    const many = calcShopping({ clothing: 25 });
    expect(many).toBeGreaterThan(few);
  });

  it('uses sensible defaults for missing fields', () => {
    const result = calcShopping({});
    expect(result).toBeGreaterThan(0);
    expect(result).toBeLessThan(5); // sanity upper bound
  });
});

// ─── Combined ─────────────────────────────────────────────────────────────────

describe('calcAll', () => {
  it('total equals sum of parts', () => {
    const formData = {
      transport: { carType: 'petrol', weeklyCarKm: 80, shortFlights: 2 },
      home:      { electricityKwh: 150, lpgKg: 7 },
      food:      { dietType: 'mixed', chicken: 4, waste: 'medium' },
      shopping:  { clothing: 12, electronics: 1, online: 3, recycling: 'sometimes' },
    };
    const r = calcAll(formData);
    const expectedTotal = r.transport + r.home + r.food + r.shopping;
    expect(r.total).toBeCloseTo(expectedTotal, 10);
  });

  it('handles empty formData without throwing', () => {
    expect(() => calcAll({})).not.toThrow();
    const r = calcAll({});
    expect(r.total).toBeGreaterThanOrEqual(0);
  });

  it('a typical Indian user produces a result in a plausible range', () => {
    const formData = {
      transport: { carType: 'petrol', weeklyCarKm: 80, weeklyMotoKm: 0, weeklyBusKm: 10, weeklyTrainKm: 20, shortFlights: 2, longFlights: 0 },
      home:      { electricityKwh: 120, gasM3: 0, lpgKg: 7, renewable: 'none' },
      food:      { dietType: 'mixed', beef: 1, chicken: 4, fish: 2, waste: 'medium' },
      shopping:  { clothing: 12, electronics: 1, online: 3, recycling: 'sometimes' },
    };
    const { total } = calcAll(formData);
    // Typical Indian footprint: 1.5–4 t
    expect(total).toBeGreaterThan(1);
    expect(total).toBeLessThan(6);
  });
});
