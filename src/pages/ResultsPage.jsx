import React, { useState, useMemo } from 'react';
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { CAT, INDIA_AVG, GLOBAL_AVG, PARIS_TARGET, getGrade } from '../constants/data.js';
import { Card, Badge } from '../components/UI.jsx';

// ─── Custom chart tooltip ──────────────────────────────────────────────────────
function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  const name  = p.payload?.name || p.name;
  const value = (+p.value).toFixed(2);
  const color = p.payload?.color || p.fill || p.color || '#064e3b';
  return (
    <div style={{
      background: 'white',
      border: '1px solid #d1fae5',
      borderRadius: 8,
      padding: '10px 14px',
      boxShadow: '0 2px 10px rgba(0,0,0,.1)',
      fontSize: 12,
    }}>
      <strong style={{ color: '#064e3b', display: 'block', marginBottom: 3 }}>{name}</strong>
      <span style={{ color }}>{value} t CO₂e</span>
    </div>
  );
}

// ─── Results Page ─────────────────────────────────────────────────────────────

/**
 * Displays the calculated results with:
 *  - Eco-grade score card
 *  - Pie + bar charts
 *  - Category progress bars
 *  - Claude AI personalised insights
 *  - LinkedIn post generator
 */
export default function ResultsPage({ results, setPage }) {
  const [aiText,    setAiText]    = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError,   setAiError]   = useState('');
  const [copied,    setCopied]    = useState(false);

  // ── Derived data ────────────────────────────────────────────────────────────
  const pieData = useMemo(() =>
    Object.entries(CAT)
      .map(([key, meta]) => ({ name: meta.label, value: +results[key].toFixed(2), color: meta.color }))
      .filter(d => d.value > 0),
    [results]
  );

  const barData = [
    { name: 'You',        value: +results.total.toFixed(2),
      fill: results.total <= INDIA_AVG ? '#16a34a' : results.total <= GLOBAL_AVG ? '#d97706' : '#dc2626' },
    { name: 'India',      value: INDIA_AVG,   fill: '#6b7280' },
    { name: 'Paris 2050', value: PARIS_TARGET, fill: '#3b82f6' },
    { name: 'World Avg',  value: GLOBAL_AVG,  fill: '#a78bfa' },
  ];

  const topCategory = useMemo(() =>
    Object.entries({ transport: results.transport, home: results.home, food: results.food, shopping: results.shopping })
      .sort(([, a], [, b]) => b - a)[0][0],
    [results]
  );

  const { g: grade, c: gradeColor, bg: gradeBg } = getGrade(results.total);
  const treesNeeded = Math.ceil(results.total * 50);

  const compareMessage =
    results.total <= INDIA_AVG
      ? `✅ You're ${(INDIA_AVG - results.total).toFixed(1)} t below India's average — excellent work!`
      : results.total <= GLOBAL_AVG
      ? `⚠️ ${(results.total - INDIA_AVG).toFixed(1)} t above India's average of ${INDIA_AVG} t`
      : `❌ ${(results.total - INDIA_AVG).toFixed(1)} t above India's avg and ${(results.total - GLOBAL_AVG).toFixed(1)} t above the global avg`;

  // ── Claude AI insights ──────────────────────────────────────────────────────
  const fetchAIInsights = async () => {
    setAiLoading(true);
    setAiError('');
    setAiText('');
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // When deploying standalone, replace with your key via environment variable:
          // 'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `You are a friendly, expert carbon footprint advisor for an Indian audience.

User's annual emissions:
• Total: ${results.total.toFixed(2)} t CO₂e  |  Grade: ${grade}
• Transport: ${results.transport.toFixed(2)} t
• Home Energy: ${results.home.toFixed(2)} t
• Food & Diet: ${results.food.toFixed(2)} t
• Shopping: ${results.shopping.toFixed(2)} t
• Highest category: ${CAT[topCategory].label}

Benchmarks — India avg: ${INDIA_AVG} t | Global avg: ${GLOBAL_AVG} t | Paris 2050 target: ${PARIS_TARGET} t

Reply with exactly this structure (use the bold headers as written):

**Assessment**
2–3 sentences comparing their footprint to India and global benchmarks. Be honest but warm.

**Top 3 Actions for ${CAT[topCategory].label}**
• Action 1 with a specific estimated saving (e.g. save X kg CO₂/year)
• Action 2 with a specific estimated saving
• Action 3 with a specific estimated saving

**One Last Thought**
A single motivating sentence tailored to their situation.

Keep the total under 180 words. India-context-aware. No markdown beyond the bold headers and bullet points.`,
          }],
        }),
      });
      const data = await response.json();
      const text = data.content?.map(b => b.text || '').join('') || '';
      if (!text) throw new Error('Empty response');
      setAiText(text);
    } catch {
      setAiError('Could not load AI insights — please check your API key and try again.');
    } finally {
      setAiLoading(false);
    }
  };

  // ── LinkedIn post template ──────────────────────────────────────────────────
  const linkedInPost = `🌱 I just calculated my carbon footprint using EcoTrack!

📊 My Result: ${results.total.toFixed(1)} t CO₂e / year  |  Grade: ${grade}
${results.total <= INDIA_AVG
  ? "✅ Below India's average of 1.9 t — great progress!"
  : "⚠️ Working on reducing toward India's avg of 1.9 t"}

My breakdown:
🚗 Transport:   ${results.transport.toFixed(2)} t
🏠 Home Energy: ${results.home.toFixed(2)} t
🥗 Food & Diet: ${results.food.toFixed(2)} t
🛍️ Shopping:    ${results.shopping.toFixed(2)} t

🌳 Needs ${treesNeeded.toLocaleString()} trees / year to fully offset

Calculate yours 👉 [YOUR-DEPLOYED-LINK-HERE]

#CarbonFootprint #Sustainability #ClimateAction #EcoTrack #GreenTech #PromptWars`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(linkedInPost);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <main id="main-content" style={{ minHeight: '100vh', background: '#f0fdf4', padding: '22px 16px' }}>
      <div style={{ maxWidth: 840, margin: '0 auto' }}>

        {/* Page header */}
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#064e3b', margin: '0 0 4px' }}>
            Your Carbon Footprint
          </h1>
          <p style={{ color: '#6b7280', fontSize: 12, margin: 0 }}>
            Annual estimate · all calculations done locally on your device
          </p>
        </div>

        {/* Score hero card */}
        <div
          className="fade-in"
          role="region"
          aria-label={`Your carbon footprint: ${results.total.toFixed(1)} tonnes CO2 per year, grade ${grade}`}
          style={{
            background: 'linear-gradient(135deg, #064e3b, #047857)',
            borderRadius: 20,
            padding: '28px 24px',
            textAlign: 'center',
            color: 'white',
            marginBottom: 16,
            boxShadow: '0 8px 32px rgba(6,78,59,.25)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 16, marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1 }}>
                {results.total.toFixed(1)}
              </div>
              <div style={{ fontSize: 15, opacity: 0.85 }}>tonnes CO₂e / year</div>
            </div>
            {/* Grade badge */}
            <div style={{
              background: gradeBg,
              color: gradeColor,
              width: 58,
              height: 58,
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 900,
              marginBottom: 8,
            }}>
              {grade}
            </div>
          </div>
          <p style={{ opacity: 0.8, fontSize: 13, margin: '6px 0 0' }}>{compareMessage}</p>
          <p style={{ opacity: 0.7, fontSize: 12, margin: '6px 0 0' }}>
            🌳 Requires planting <strong>{treesNeeded.toLocaleString()} trees / year</strong> to fully offset
          </p>
        </div>

        {/* Charts row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 14,
          marginBottom: 0,
        }}>
          {/* Donut pie chart */}
          <Card>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: '#064e3b', margin: '0 0 14px' }}>
              Emissions Breakdown
            </h2>
            <ResponsiveContainer width="100%" height={175}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map(entry => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, justifyContent: 'center', marginTop: 8 }}>
              {pieData.map(d => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                  {d.name}: {d.value} t
                </div>
              ))}
            </div>
          </Card>

          {/* Benchmark bar chart */}
          <Card>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: '#064e3b', margin: '0 0 14px' }}>
              vs. Global Benchmarks
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData} margin={{ left: -20, right: 8, top: 4, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0fdf4" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 10 }} unit=" t" />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="value" radius={[5, 5, 0, 0]}>
                  {barData.map(entry => <Cell key={entry.name} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Category breakdown bars */}
        <Card style={{ marginTop: 14 }}>
          <h2 style={{ fontSize: 13, fontWeight: 700, color: '#064e3b', margin: '0 0 18px' }}>
            Category Breakdown
          </h2>
          {Object.entries(CAT).map(([key, meta]) => {
            const value = results[key];
            const pct   = results.total > 0 ? (value / results.total) * 100 : 0;
            return (
              <div key={key} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span aria-hidden="true">{meta.icon}</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{meta.label}</span>
                    {key === topCategory && (
                      <Badge text="Highest" color="#dc2626" bg="#fef2f2" />
                    )}
                  </div>
                  <strong style={{ fontSize: 13, color: meta.color }}>{value.toFixed(2)} t</strong>
                </div>
                <div style={{ height: 8, background: '#f3f4f6', borderRadius: 4, overflow: 'hidden' }}>
                  <div
                    className="bar-fill"
                    style={{ height: '100%', width: `${pct}%`, background: meta.color, borderRadius: 4 }}
                    role="progressbar"
                    aria-valuenow={Math.round(pct)}
                    aria-label={`${meta.label}: ${value.toFixed(2)} tonnes (${Math.round(pct)}%)`}
                  />
                </div>
                <p style={{ fontSize: 10, color: '#9ca3af', marginTop: 3, textAlign: 'right' }}>
                  {pct.toFixed(0)}% of total
                </p>
              </div>
            );
          })}
        </Card>

        {/* AI Personalised Insights */}
        <Card>
          <h2 style={{ fontSize: 13, fontWeight: 700, color: '#064e3b', margin: '0 0 12px' }}>
            🤖 AI-Powered Personalised Insights
          </h2>

          {!aiText && !aiLoading && (
            <div style={{ textAlign: 'center', padding: '14px 0' }}>
              <p style={{ color: '#6b7280', fontSize: 13, marginBottom: 14 }}>
                Get personalised Claude AI recommendations based on your exact footprint data
              </p>
              <button
                onClick={fetchAIInsights}
                aria-label="Generate personalised AI carbon reduction tips"
                style={{
                  background: '#064e3b',
                  color: 'white',
                  border: 'none',
                  padding: '10px 22px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                ✨ Generate My Personalised Tips
              </button>
            </div>
          )}

          {aiLoading && (
            <div style={{ textAlign: 'center', padding: '16px' }} aria-live="polite" aria-label="Loading AI insights">
              <p style={{ color: '#6b7280', fontSize: 13 }}>⏳ Analysing your footprint with Claude AI…</p>
            </div>
          )}

          {aiError && (
            <p style={{ color: '#dc2626', fontSize: 13 }}>{aiError}</p>
          )}

          {aiText && (
            <div
              aria-live="polite"
              style={{
                fontSize: 13,
                lineHeight: 1.75,
                color: '#374151',
                whiteSpace: 'pre-wrap',
                background: '#f9fafb',
                borderRadius: 10,
                padding: 16,
              }}
            >
              {aiText}
            </div>
          )}
        </Card>

        {/* LinkedIn Post Generator */}
        <Card>
          <h2 style={{ fontSize: 13, fontWeight: 700, color: '#064e3b', margin: '0 0 8px' }}>
            📢 LinkedIn Post Template
          </h2>
          <p style={{ fontSize: 11, color: '#6b7280', marginBottom: 10 }}>
            Copy this for your submission's social media requirement — replace the link placeholder before posting:
          </p>
          <pre style={{
            background: '#f9fafb',
            border: '1px solid #e7f5ee',
            borderRadius: 8,
            padding: 14,
            fontSize: 11,
            lineHeight: 1.7,
            color: '#374151',
            marginBottom: 12,
            overflowX: 'auto',
          }}>
            {linkedInPost}
          </pre>
          <button
            onClick={handleCopy}
            aria-label="Copy LinkedIn post text to clipboard"
            style={{
              background: copied ? '#16a34a' : '#064e3b',
              color: 'white',
              border: 'none',
              padding: '9px 18px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 700,
              transition: 'background 0.25s',
            }}
          >
            {copied ? '✅ Copied!' : '📋 Copy to Clipboard'}
          </button>
        </Card>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', paddingBottom: 32 }}>
          <button
            onClick={() => setPage('actions')}
            aria-label="View your personalised action plan"
            style={{
              background: '#16a34a',
              color: 'white',
              border: 'none',
              padding: '13px 28px',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            🎯 View Action Plan
          </button>
          <button
            onClick={() => setPage('calculator')}
            aria-label="Recalculate your carbon footprint"
            style={{
              background: 'none',
              border: '2px solid #16a34a',
              color: '#16a34a',
              padding: '13px 24px',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            🔄 Recalculate
          </button>
        </div>
      </div>
    </main>
  );
}
