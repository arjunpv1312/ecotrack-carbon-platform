import React, { useState, useMemo } from 'react';
import { CAT, ACTIONS } from '../constants/data.js';
import { Badge } from '../components/UI.jsx';

/**
 * Action plan page.
 * Categories are sorted by the user's highest-emission areas when
 * results are available; otherwise shown in default order.
 */
export default function ActionsPage({ results, setPage }) {

  // Sort categories by emission value (highest first) if results exist
  const sortedCategories = useMemo(() => {
    if (!results) return Object.keys(CAT);
    return Object.entries({
      transport: results.transport,
      home:      results.home,
      food:      results.food,
      shopping:  results.shopping,
    })
      .sort(([, a], [, b]) => b - a)
      .map(([key]) => key);
  }, [results]);

  const [activeCategory, setActiveCategory] = useState(sortedCategories[0]);

  return (
    <main id="main-content" style={{ minHeight: '100vh', background: '#f0fdf4', padding: '22px 16px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>

        {/* Back link */}
        <button
          onClick={() => setPage(results ? 'results' : 'home')}
          aria-label="Go back"
          style={{
            background: 'none',
            border: 'none',
            color: '#064e3b',
            fontSize: 13,
            fontWeight: 600,
            padding: 0,
            marginBottom: 14,
          }}
        >
          ← Back
        </button>

        <h1 style={{ fontSize: 24, fontWeight: 800, color: '#064e3b', margin: '0 0 6px' }}>
          Your Action Plan
        </h1>
        <p style={{ color: '#6b7280', fontSize: 13, marginBottom: 20 }}>
          {results
            ? 'Categories sorted by your highest-emission areas'
            : 'Practical steps to reduce your carbon impact'}
        </p>

        {/* Category tab list */}
        <div role="tablist" aria-label="Emission categories" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
          {sortedCategories.map((key, index) => {
            const meta   = CAT[key];
            const isActive = activeCategory === key;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${key}`}
                id={`tab-${key}`}
                onClick={() => setActiveCategory(key)}
                style={{
                  padding: '8px 15px',
                  borderRadius: 20,
                  border: `2px solid ${isActive ? meta.color : '#d1fae5'}`,
                  background: isActive ? meta.color : 'white',
                  color: isActive ? 'white' : '#374151',
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  transition: 'all 0.15s',
                }}
              >
                <span aria-hidden="true">{meta.icon}</span>
                {meta.label}
                {/* Highest badge on the top category when results exist */}
                {results && index === 0 && (
                  <Badge
                    text="Top"
                    color={isActive ? 'white' : '#dc2626'}
                    bg={isActive ? 'rgba(255,255,255,.25)' : '#fef2f2'}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Action cards */}
        <div
          role="tabpanel"
          id={`panel-${activeCategory}`}
          aria-labelledby={`tab-${activeCategory}`}
        >
          {(ACTIONS[activeCategory] || []).map((action, index) => (
            <div
              key={index}
              className="fade-in"
              style={{
                background: 'white',
                borderRadius: 14,
                padding: 18,
                marginBottom: 12,
                border: '1px solid #e7f5ee',
                display: 'flex',
                gap: 14,
                boxShadow: '0 1px 6px rgba(0,0,0,.04)',
              }}
            >
              <span style={{ fontSize: 28, flexShrink: 0 }} aria-hidden="true">
                {action.icon}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6, marginBottom: 5 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: '#064e3b', margin: 0 }}>
                    {action.title}
                  </h3>
                  <Badge
                    text={`${action.impact} Impact`}
                    color={
                      action.impact === 'High'   ? '#16a34a' :
                      action.impact === 'Medium' ? '#d97706' : '#6b7280'
                    }
                    bg={
                      action.impact === 'High'   ? '#dcfce7' :
                      action.impact === 'Medium' ? '#fef3c7' : '#f9fafb'
                    }
                  />
                </div>
                <p style={{ fontSize: 12, color: '#16a34a', fontWeight: 700, margin: '0 0 5px' }}>
                  💚 Potential saving: {action.saving}
                </p>
                <p style={{ fontSize: 12, color: '#6b7280', margin: 0, lineHeight: 1.6 }}>
                  💡 {action.tip}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', paddingBottom: 32, marginTop: 8 }}>
          <button
            onClick={() => setPage('home')}
            aria-label="Go to homepage"
            style={{
              background: '#064e3b',
              color: 'white',
              border: 'none',
              padding: '12px 28px',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            🌍 Back to Home
          </button>
        </div>
      </div>
    </main>
  );
}
