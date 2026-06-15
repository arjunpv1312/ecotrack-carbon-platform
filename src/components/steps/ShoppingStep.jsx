import React from 'react';
import { Inp, Sel } from '../UI.jsx';

/**
 * Calculator Step 4 — Shopping and consumption habits.
 * Covers clothing, electronics, online orders, and recycling behaviour.
 */
export default function ShoppingStep({ data, update }) {
  return (
    <section aria-label="Shopping and consumption habits">
      <h3 style={{ fontSize: 17, fontWeight: 700, color: '#064e3b', margin: '0 0 18px' }}>
        🛍️ Shopping & Consumption
      </h3>

      <Inp
        label="New clothing items per year"
        id="clothing"
        value={data.clothing ?? 10}
        onChange={v => update('clothing', v)}
        unit="items / yr"
        hint="T-shirts, jeans, shoes, bags, accessories…"
      />

      <Inp
        label="New electronic devices per year"
        id="electronics"
        value={data.electronics ?? 1}
        onChange={v => update('electronics', v)}
        unit="devices / yr"
        hint="Phones, laptops, TVs, appliances…"
      />

      <Inp
        label="Online orders per month"
        id="online"
        value={data.online ?? 2}
        onChange={v => update('online', v)}
        unit="orders / month"
        hint="Amazon, Flipkart, Myntra, Swiggy, etc."
      />

      <Sel
        label="Recycling & sustainability habits"
        id="recycling"
        value={data.recycling || 'sometimes'}
        onChange={v => update('recycling', v)}
        options={[
          { v: 'always',    l: "♻️ Always — I recycle, compost, and upcycle" },
          { v: 'sometimes', l: "🔄 Sometimes — when it's convenient" },
          { v: 'never',     l: "🗑️ Rarely — I don't usually recycle" },
        ]}
      />
    </section>
  );
}
