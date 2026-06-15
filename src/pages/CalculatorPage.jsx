import React, { useState } from 'react';
import { STEPS, DEFAULT_FORM } from '../constants/data.js';
import { calcAll } from '../utils/carbonCalculations.js';
import { sanitizeFormData } from '../utils/sanitize.js';
import TransportStep from '../components/steps/TransportStep.jsx';
import HomeStep      from '../components/steps/HomeStep.jsx';
import FoodStep      from '../components/steps/FoodStep.jsx';
import ShoppingStep  from '../components/steps/ShoppingStep.jsx';

/**
 * Multi-step carbon footprint calculator.
 * Manages step state locally; lifts results up to App on completion.
 */
export default function CalculatorPage({ formData, setFormData, setPage, setResults }) {
  const [step, setStep] = useState(0);

  /** Update a single field within a category */
  const update = (category, key, value) => {
    setFormData(prev => ({
      ...prev,
      [category]: { ...prev[category], [key]: value },
    }));
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(s => s + 1);
    } else {
      const clean = sanitizeFormData(formData);
      setResults(calcAll(clean));
      setPage('results');
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(s => s - 1);
    else setPage('home');
  };

  const stepProps = {
    transport: {
      data: formData.transport,
      update: (k, v) => update('transport', k, v),
    },
    home: {
      data: formData.home,
      update: (k, v) => update('home', k, v),
    },
    food: {
      data: formData.food,
      update: (k, v) => update('food', k, v),
    },
    shopping: {
      data: formData.shopping,
      update: (k, v) => update('shopping', k, v),
    },
  };

  return (
    <main id="main-content" style={{ minHeight: '100vh', background: '#f0fdf4', padding: '22px 16px' }}>
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#064e3b', margin: '0 0 4px' }}>
            Carbon Footprint Calculator
          </h1>
          <p style={{ color: '#6b7280', fontSize: 12, margin: 0 }}>
            Step {step + 1} of {STEPS.length}
          </p>
        </div>

        {/* Progress bar */}
        <div
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step].label}`}
          style={{ display: 'flex', gap: 6, marginBottom: 24 }}
        >
          {STEPS.map((s, i) => (
            <div key={s.id} style={{ flex: 1, textAlign: 'center' }}>
              <div
                style={{
                  height: 5,
                  borderRadius: 3,
                  background: i <= step ? '#16a34a' : '#d1fae5',
                  transition: 'background 0.3s',
                  marginBottom: 4,
                }}
              />
              <span
                style={{
                  fontSize: 10,
                  color: i <= step ? '#16a34a' : '#9ca3af',
                  fontWeight: i === step ? 700 : 400,
                }}
              >
                {s.icon} {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Step content */}
        <div
          className="fade-in"
          style={{
            background: 'white',
            borderRadius: 20,
            padding: 26,
            boxShadow: '0 4px 24px rgba(0,0,0,.07)',
            border: '1px solid #e7f5ee',
          }}
        >
          {step === 0 && <TransportStep {...stepProps.transport} />}
          {step === 1 && <HomeStep      {...stepProps.home} />}
          {step === 2 && <FoodStep      {...stepProps.food} />}
          {step === 3 && <ShoppingStep  {...stepProps.shopping} />}

          {/* Navigation */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 22,
              paddingTop: 18,
              borderTop: '1px solid #e7f5ee',
            }}
          >
            <button
              onClick={handleBack}
              aria-label={step > 0 ? 'Go to previous step' : 'Cancel and go home'}
              style={{
                background: 'none',
                border: '1.5px solid #d1fae5',
                padding: '10px 20px',
                borderRadius: 10,
                color: '#374151',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {step > 0 ? '← Previous' : 'Cancel'}
            </button>

            <button
              onClick={handleNext}
              aria-label={
                step < STEPS.length - 1
                  ? `Continue to ${STEPS[step + 1]?.label}`
                  : 'Calculate my carbon footprint'
              }
              style={{
                background: '#16a34a',
                border: 'none',
                padding: '10px 22px',
                borderRadius: 10,
                color: 'white',
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {step < STEPS.length - 1
                ? `${STEPS[step + 1]?.label} →`
                : '🎯 Calculate My Footprint'}
            </button>
          </div>
        </div>

        <p style={{ textAlign: 'center', fontSize: 11, color: '#9ca3af', marginTop: 14 }}>
          🔒 All calculations run locally — no data is stored or transmitted to any server
        </p>
      </div>
    </main>
  );
}
