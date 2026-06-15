import React, { useState } from 'react';
import Nav            from './components/Nav.jsx';
import HomePage       from './pages/HomePage.jsx';
import CalculatorPage from './pages/CalculatorPage.jsx';
import ResultsPage    from './pages/ResultsPage.jsx';
import ActionsPage    from './pages/ActionsPage.jsx';
import { DEFAULT_FORM } from './constants/data.js';

/**
 * Root application component.
 *
 * Manages:
 *  - Page routing (home | calculator | results | actions)
 *  - Form data state (lifted so it persists across step navigation)
 *  - Calculation results state
 *
 * Architecture: client-side SPA with no router library dependency.
 * All state lives in memory; nothing is persisted to localStorage
 * or sent to any server (privacy-first design).
 */
export default function App() {
  const [page,     setPage]     = useState('home');
  const [formData, setFormData] = useState(DEFAULT_FORM);
  const [results,  setResults]  = useState(null);

  // Guard: if user navigates directly to results without calculating, redirect
  const activePage = page === 'results' && !results ? 'calculator' : page;

  return (
    <div style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif", minHeight: '100vh' }}>
      <Nav
        page={activePage}
        setPage={setPage}
        hasResults={results !== null}
      />

      {activePage === 'home' && (
        <HomePage setPage={setPage} />
      )}

      {activePage === 'calculator' && (
        <CalculatorPage
          formData={formData}
          setFormData={setFormData}
          setPage={setPage}
          setResults={setResults}
        />
      )}

      {activePage === 'results' && (
        <ResultsPage
          results={results}
          setPage={setPage}
        />
      )}

      {activePage === 'actions' && (
        <ActionsPage
          results={results}
          setPage={setPage}
        />
      )}
    </div>
  );
}
