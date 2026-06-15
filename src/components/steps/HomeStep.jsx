import React from 'react';
import { Inp, Sel } from '../UI.jsx';

/**
 * Calculator Step 2 — Home energy consumption.
 * Covers electricity, piped gas, LPG, and renewable energy usage.
 */
export default function HomeStep({ data, update }) {
  return (
    <section aria-label="Home energy usage">
      <h3 style={{ fontSize: 17, fontWeight: 700, color: '#064e3b', margin: '0 0 18px' }}>
        🏠 Home Energy Use
      </h3>

      <Inp
        label="Monthly electricity consumption"
        id="electricityKwh"
        value={data.electricityKwh || 0}
        onChange={v => update('electricityKwh', v)}
        unit="kWh / month"
        hint="Check your electricity bill — average Indian home uses 100–200 kWh"
      />

      <Inp
        label="Monthly piped gas"
        id="gasM3"
        value={data.gasM3 || 0}
        onChange={v => update('gasM3', v)}
        unit="m³ / month"
        hint="Enter 0 if you don't have a piped gas connection"
      />

      <Inp
        label="Monthly LPG (cooking gas)"
        id="lpgKg"
        value={data.lpgKg || 0}
        onChange={v => update('lpgKg', v)}
        unit="kg / month"
        hint="14.2 kg cylinder = 14.2 kg — enter your monthly average"
      />

      <Sel
        label="Renewable energy at home"
        id="renewable"
        value={data.renewable || 'none'}
        onChange={v => update('renewable', v)}
        options={[
          { v: 'none',    l: 'No renewable energy' },
          { v: 'partial', l: '⚡ Partial solar / wind (some bills covered)' },
          { v: 'mostly',  l: '☀️ Mostly renewable (60%+ of total usage)' },
        ]}
      />
    </section>
  );
}
