// ─── Shared UI Atoms ──────────────────────────────────────────────────────────

const inputStyle = {
  width: '100%',
  padding: '9px 12px',
  border: '1.5px solid #d1fae5',
  borderRadius: 8,
  fontSize: 14,
  background: '#f9fafb',
  color: '#111827',
};

/**
 * Accessible number input with label, hint, and unit.
 */
export function Inp({ label, id, value, onChange, unit, hint, min = 0, max, step = 1 }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label htmlFor={id} style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 3 }}>
        {label}
      </label>
      {hint && <p style={{ fontSize: 11, color: '#9ca3af', margin: '0 0 4px' }}>{hint}</p>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          id={id}
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          aria-label={label}
          onChange={e => onChange(parseFloat(e.target.value) || 0)}
          style={inputStyle}
          onFocus={e => { e.target.style.borderColor = '#16a34a'; e.target.style.boxShadow = '0 0 0 3px rgba(22,163,74,.15)'; }}
          onBlur={e => { e.target.style.borderColor = '#d1fae5'; e.target.style.boxShadow = 'none'; }}
        />
        {unit && <span style={{ fontSize: 11, color: '#6b7280', whiteSpace: 'nowrap' }}>{unit}</span>}
      </div>
    </div>
  );
}

/**
 * Accessible select/dropdown with label and hint.
 */
export function Sel({ label, id, value, onChange, options, hint }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label htmlFor={id} style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 3 }}>
        {label}
      </label>
      {hint && <p style={{ fontSize: 11, color: '#9ca3af', margin: '0 0 4px' }}>{hint}</p>}
      <select
        id={id}
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label={label}
        style={{ ...inputStyle, cursor: 'pointer' }}
        onFocus={e => { e.target.style.borderColor = '#16a34a'; }}
        onBlur={e => { e.target.style.borderColor = '#d1fae5'; }}
      >
        {options.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
  );
}

/**
 * Coloured pill badge.
 */
export function Badge({ text, color, bg }) {
  return (
    <span style={{ padding: '2px 9px', borderRadius: 10, fontSize: 10, fontWeight: 700, color, background: bg }}>
      {text}
    </span>
  );
}

/**
 * Section card wrapper.
 */
export function Card({ children, style = {} }) {
  return (
    <div
      className="fade-in"
      style={{
        background: 'white',
        borderRadius: 16,
        padding: 22,
        boxShadow: '0 2px 12px rgba(0,0,0,.06)',
        border: '1px solid #e7f5ee',
        marginBottom: 16,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
