import React from 'react';

const STATS = [
  ['4.7 t', '🌐', 'Global avg CO₂ per person / year'],
  ['1.9 t', '🇮🇳', 'India avg CO₂ per person / year'],
  ['2.0 t', '🎯', 'Paris Agreement 2050 target'],
  ['37 Gt', '📊', 'Total global emissions (2023)'],
];

const HOW_IT_WORKS = [
  ['📝', 'Answer 4 Categories', 'Transport, home energy, diet, and shopping — takes just 3 minutes.'],
  ['📊', 'See Your CO₂ Score',  'Detailed breakdown with charts and global benchmark comparisons.'],
  ['🤖', 'AI Recommendations',  'Claude AI analyses your data and generates personalised action tips.'],
  ['🎯', 'Follow Your Plan',    'Curated steps sorted by your highest-impact emission categories.'],
];

/**
 * Landing / home page.
 */
export default function HomePage({ setPage }) {
  return (
    <main id="main-content">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        style={{
          background: 'linear-gradient(150deg, #022c22, #064e3b 40%, #047857)',
          padding: '60px 22px 72px',
          textAlign: 'center',
          color: 'white',
        }}
      >
        <div style={{ fontSize: 52, marginBottom: 10 }} aria-hidden="true">🌍</div>
        <h1
          id="hero-heading"
          style={{ fontSize: 42, fontWeight: 900, margin: '0 0 14px', letterSpacing: '-1px' }}
        >
          EcoTrack
        </h1>
        <p style={{ fontSize: 18, opacity: 0.88, maxWidth: 480, margin: '0 auto 32px', lineHeight: 1.6 }}>
          Understand your carbon footprint, compare with global benchmarks, and take
          meaningful action — in under 3 minutes.
        </p>
        <button
          onClick={() => setPage('calculator')}
          aria-label="Start the carbon footprint calculator"
          style={{
            background: 'white',
            color: '#064e3b',
            border: 'none',
            padding: '14px 34px',
            borderRadius: 50,
            fontSize: 16,
            fontWeight: 800,
            boxShadow: '0 4px 20px rgba(0,0,0,.22)',
          }}
        >
          Calculate My Footprint →
        </button>
      </section>

      {/* ── Stats band ───────────────────────────────────────────────── */}
      <section
        aria-label="Global carbon statistics"
        style={{
          background: 'rgba(6,78,59,.05)',
          padding: '28px 22px',
          borderBottom: '1px solid #d1fae5',
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: 18,
          }}
        >
          {STATS.map(([value, icon, label]) => (
            <div key={value} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 22 }} aria-hidden="true">{icon}</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#064e3b', margin: '4px 0 2px' }}>
                {value}
              </div>
              <div style={{ fontSize: 11, color: '#6b7280', lineHeight: 1.4 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section
        aria-labelledby="how-heading"
        style={{ maxWidth: 900, margin: '0 auto', padding: '52px 22px' }}
      >
        <h2
          id="how-heading"
          style={{ fontSize: 26, fontWeight: 800, color: '#064e3b', textAlign: 'center', marginBottom: 32 }}
        >
          How EcoTrack Works
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: 18,
          }}
        >
          {HOW_IT_WORKS.map(([icon, title, desc]) => (
            <div
              key={title}
              style={{
                background: 'white',
                borderRadius: 16,
                padding: 20,
                border: '1px solid #e7f5ee',
                boxShadow: '0 2px 8px rgba(0,0,0,.04)',
              }}
            >
              <div style={{ fontSize: 30, marginBottom: 10 }} aria-hidden="true">{icon}</div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#064e3b', margin: '0 0 6px' }}>{title}</h3>
              <p style={{ fontSize: 12, color: '#6b7280', margin: 0, lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA banner ───────────────────────────────────────────────── */}
      <section
        style={{
          background: 'linear-gradient(135deg, #064e3b, #047857)',
          padding: '46px 22px',
          textAlign: 'center',
          color: 'white',
        }}
      >
        <h2 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 10px' }}>
          Ready to know your impact?
        </h2>
        <p style={{ opacity: 0.8, margin: '0 0 22px', fontSize: 14 }}>
          Free · Anonymous · Results in 3 minutes
        </p>
        <button
          onClick={() => setPage('calculator')}
          aria-label="Start carbon footprint calculator"
          style={{
            background: 'white',
            color: '#064e3b',
            border: 'none',
            padding: '13px 30px',
            borderRadius: 50,
            fontSize: 15,
            fontWeight: 800,
          }}
        >
          Start Now →
        </button>
      </section>
    </main>
  );
}
