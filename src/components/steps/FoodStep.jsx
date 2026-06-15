import React from 'react';
import { Inp, Sel } from '../UI.jsx';

const MEATS = [
  ['beef',    '🐄 Beef'],
  ['lamb',    '🐑 Lamb'],
  ['pork',    '🐷 Pork / Bacon'],
  ['chicken', '🐔 Chicken / Turkey'],
  ['fish',    '🐟 Fish / Seafood'],
];

/**
 * Calculator Step 3 — Diet and food habits.
 * Covers overall diet type, specific meat consumption, and food waste.
 */
export default function FoodStep({ data, update }) {
  return (
    <section aria-label="Diet and food habits">
      <h3 style={{ fontSize: 17, fontWeight: 700, color: '#064e3b', margin: '0 0 18px' }}>
        🥗 Diet & Food Habits
      </h3>

      <Sel
        label="Overall diet type"
        id="dietType"
        value={data.dietType || 'mixed'}
        onChange={v => update('dietType', v)}
        options={[
          { v: 'vegan',       l: '🌱 Vegan' },
          { v: 'vegetarian',  l: '🥚 Vegetarian' },
          { v: 'mixed',       l: '🍗 Mixed (occasional meat)' },
          { v: 'heavy',       l: '🥩 Meat-heavy (daily)' },
        ]}
      />

      <p style={{ fontSize: 12, color: '#6b7280', margin: '0 0 12px' }}>
        Meals per week containing each (enter 0 if you don't eat it):
      </p>

      {MEATS.map(([key, label]) => (
        <Inp
          key={key}
          label={label}
          id={key}
          value={data[key] || 0}
          onChange={v => update(key, v)}
          unit="meals / week"
          min={0}
          max={21}
        />
      ))}

      <Sel
        label="Food waste level"
        id="waste"
        value={data.waste || 'medium'}
        onChange={v => update('waste', v)}
        options={[
          { v: 'low',    l: '✅ Low — I rarely waste food' },
          { v: 'medium', l: '⚠️ Medium — some food goes to waste' },
          { v: 'high',   l: '❌ High — I often throw away food' },
        ]}
      />
    </section>
  );
}
