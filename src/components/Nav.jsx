import React from 'react';

/**
 * Sticky top navigation bar.
 * Shows Calculator and Actions links always; Results link appears once
 * the user has completed a calculation.
 */
export default function Nav({ page, setPage, hasResults }) {
  const navLinks = [
    { id: 'calculator', label: '🧮 Calculate' },
    { id: 'actions',    label: '🎯 Actions'   },
    ...(hasResults ? [{ id: 'results', label: '📊 Results' }] : []),
  ];

  return (
    <>
      {/* Skip-to-content link for keyboard/screen-reader users */}
      <a href="#main-content" className="skip-link">Skip to content</a>

      <nav
        role="navigation"
        aria-label="Main navigation"
        style={{
          background: 'white',
          borderBottom: '1px solid #e7f5ee',
          padding: '0 18px',
          height: 54,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 1px 6px rgba(0,0,0,.06)',
        }}
      >
        {/* Brand */}
        <button
          onClick={() => setPage('home')}
          aria-label="EcoTrack — go to homepage"
          style={{
            background: 'none',
            border: 'none',
            fontWeight: 800,
            fontSize: 16,
            color: '#064e3b',
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            padding: 0,
          }}
        >
          🌍 EcoTrack
        </button>

        {/* Links */}
        <div style={{ display: 'flex', gap: 6 }}>
          {navLinks.map(n => {
            const isActive = page === n.id;
            return (
              <button
                key={n.id}
                onClick={() => setPage(n.id)}
                aria-current={isActive ? 'page' : undefined}
                style={{
                  background: isActive ? '#064e3b' : 'none',
                  border: isActive ? 'none' : '1px solid #d1fae5',
                  color: isActive ? 'white' : '#374151',
                  padding: '6px 12px',
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {n.label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
