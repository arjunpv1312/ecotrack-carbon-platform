import React from 'react';
import { Inp, Sel } from '../UI.jsx';

/**
 * Calculator Step 1 — Transportation habits.
 * Covers car type, weekly distances, and annual flights.
 */
export default function TransportStep({ data, update }) {
  return (
    <section aria-label="Transport habits">
      <h3 style={{ fontSize: 17, fontWeight: 700, color: '#064e3b', margin: '0 0 18px' }}>
        🚗 Transportation Habits
      </h3>

      <Sel
        label="Primary vehicle type"
        id="carType"
        value={data.carType || 'none'}
        onChange={v => update('carType', v)}
        options={[
          { v: 'none',     l: "No car / I don't drive" },
          { v: 'electric', l: '⚡ Electric vehicle' },
          { v: 'diesel',   l: 'Diesel car' },
          { v: 'petrol',   l: 'Petrol / CNG car' },
        ]}
      />

      {data.carType && data.carType !== 'none' && (
        <Inp
          label="Weekly driving distance"
          id="weeklyCarKm"
          value={data.weeklyCarKm || 0}
          onChange={v => update('weeklyCarKm', v)}
          unit="km / week"
          hint="Average kilometres driven per week"
        />
      )}

      <Inp
        label="Weekly motorcycle / scooter"
        id="weeklyMotoKm"
        value={data.weeklyMotoKm || 0}
        onChange={v => update('weeklyMotoKm', v)}
        unit="km / week"
      />

      <Inp
        label="Weekly bus travel"
        id="weeklyBusKm"
        value={data.weeklyBusKm || 0}
        onChange={v => update('weeklyBusKm', v)}
        unit="km / week"
      />

      <Inp
        label="Weekly train / metro"
        id="weeklyTrainKm"
        value={data.weeklyTrainKm || 0}
        onChange={v => update('weeklyTrainKm', v)}
        unit="km / week"
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Inp
          label="Short flights / year"
          id="shortFlights"
          value={data.shortFlights || 0}
          onChange={v => update('shortFlights', v)}
          unit="flights"
          hint="Under 3 hrs"
        />
        <Inp
          label="Long flights / year"
          id="longFlights"
          value={data.longFlights || 0}
          onChange={v => update('longFlights', v)}
          unit="flights"
          hint="Over 3 hrs"
        />
      </div>
    </section>
  );
}
