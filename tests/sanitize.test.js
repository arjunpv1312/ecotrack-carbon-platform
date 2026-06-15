import { describe, it, expect } from 'vitest';
import { clampNumber, sanitizeEnum, sanitizeFormData } from '../src/utils/sanitize.js';

describe('clampNumber', () => {
  it('clamps above max', ()  => expect(clampNumber(9999, 0, 100)).toBe(100));
  it('clamps below min', ()  => expect(clampNumber(-5,   0, 100)).toBe(0));
  it('returns fallback on NaN', () => expect(clampNumber('abc', 0, 100, 42)).toBe(42));
  it('returns fallback on null',  () => expect(clampNumber(null, 0, 100, 7)).toBe(7));
  it('passes valid value',   () => expect(clampNumber(50,    0, 100)).toBe(50));
});

describe('sanitizeEnum', () => {
  it('returns value when in allowed set',      () => expect(sanitizeEnum('petrol', ['petrol','diesel'], 'none')).toBe('petrol'));
  it('returns fallback when not in allowed set', () => expect(sanitizeEnum('jet',   ['petrol','diesel'], 'none')).toBe('none'));
  it('returns fallback for undefined',           () => expect(sanitizeEnum(undefined, ['a'], 'a')).toBe('a'));
});

describe('sanitizeFormData', () => {
  it('handles empty object without throwing', () => {
    expect(() => sanitizeFormData({})).not.toThrow();
  });

  it('clamps extreme flight values', () => {
    const out = sanitizeFormData({ transport: { shortFlights: 9999 } });
    expect(out.transport.shortFlights).toBe(100);
  });

  it('replaces invalid carType with none', () => {
    const out = sanitizeFormData({ transport: { carType: 'rocket' } });
    expect(out.transport.carType).toBe('none');
  });

  it('clamps beef meals above 21', () => {
    const out = sanitizeFormData({ food: { beef: 100 } });
    expect(out.food.beef).toBe(21);
  });

  it('replaces invalid dietType with mixed', () => {
    const out = sanitizeFormData({ food: { dietType: 'carnivore' } });
    expect(out.food.dietType).toBe('mixed');
  });

  it('replaces invalid recycling with sometimes', () => {
    const out = sanitizeFormData({ shopping: { recycling: 'maybe' } });
    expect(out.shopping.recycling).toBe('sometimes');
  });

  it('produces full structure even from empty input', () => {
    const out = sanitizeFormData({});
    expect(out).toHaveProperty('transport');
    expect(out).toHaveProperty('home');
    expect(out).toHaveProperty('food');
    expect(out).toHaveProperty('shopping');
  });
});
