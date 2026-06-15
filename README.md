# 🌍 EcoTrack — Carbon Footprint Awareness Platform

> PromptWars Virtual · Main Challenge 3

EcoTrack helps individuals understand, track, and reduce their carbon footprint through a personalised 4-step calculator, AI-powered insights, and a curated action plan.

---

## ✨ Features

| Feature | Details |
|---|---|
| **4-Step Calculator** | Transport · Home Energy · Diet & Food · Shopping |
| **Visual Results** | Donut chart · benchmark bar chart · category progress bars |
| **Eco-Grade** | A+ → F score based on annual CO₂e tonnage |
| **AI Insights** | Personalised tips powered by Claude AI (Anthropic) |
| **Action Plan** | 16 curated actions sorted by highest-impact category |
| **LinkedIn Post** | Auto-generated share template for the submission requirement |
| **Accessibility** | ARIA roles · keyboard nav · skip link · screen-reader labels |
| **Privacy-first** | All calculations run locally · zero data transmitted |

---

## 🚀 Quick Start

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/ecotrack-carbon-platform.git
cd ecotrack-carbon-platform

# 2. Install dependencies
npm install

# 3. Add your API key
cp .env.example .env.local
# Edit .env.local and paste your Anthropic API key

# 4. Run locally
npm run dev
# → http://localhost:5173
```

---

## 🧪 Run Tests

```bash
npm test
```

Tests cover all four calculation modules with 15 assertions verifying:
- Known-input / known-output pairs
- Zero / empty input safety
- Discount factor application (renewables, recycling)
- Combined total integrity

---

## 📦 Deploy to Vercel (recommended)

```bash
# Option A — Vercel CLI
npm install -g vercel
npm run build
vercel --prod

# Option B — GitHub import (no CLI needed)
# 1. Push this repo to GitHub
# 2. Go to https://vercel.com/new → Import → select the repo
# 3. Add environment variable: VITE_ANTHROPIC_API_KEY = your key
# 4. Click Deploy — live URL in ~60 seconds
```

> **Important:** Add `VITE_ANTHROPIC_API_KEY` in Vercel → Project → Settings → Environment Variables, then redeploy.

---

## 🗂️ Project Structure

```
ecotrack/
├── src/
│   ├── constants/
│   │   └── data.js              # CAT, ACTIONS, grade thresholds, defaults
│   ├── utils/
│   │   └── carbonCalculations.js # Pure calc functions (JSDoc + testable)
│   ├── components/
│   │   ├── Nav.jsx              # Sticky navigation bar
│   │   ├── UI.jsx               # Reusable atoms: Inp, Sel, Badge, Card
│   │   └── steps/
│   │       ├── TransportStep.jsx
│   │       ├── HomeStep.jsx
│   │       ├── FoodStep.jsx
│   │       └── ShoppingStep.jsx
│   ├── pages/
│   │   ├── HomePage.jsx         # Landing page
│   │   ├── CalculatorPage.jsx   # Multi-step form
│   │   ├── ResultsPage.jsx      # Charts + AI + share template
│   │   └── ActionsPage.jsx      # Tabbed action plan
│   ├── App.jsx                  # Root component + routing state
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles + animations
├── tests/
│   └── carbonCalculations.test.js
├── public/
│   └── favicon.svg
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🔬 Emission Factors & Data Sources

| Category | Source |
|---|---|
| India electricity grid | CEA Grid Emission Factor 2022–23: **0.82 kg CO₂/kWh** |
| Road transport | IPCC AR6 (2021) · ICCT |
| Flights | ICCT · UK DEFRA per-passenger estimates |
| Food & diet | Poore & Nemecek (2018) · Our World in Data |
| LPG / natural gas | BEE India combustion factors |

---

## 🏆 Evaluation Criteria Coverage

| Criterion | Implementation |
|---|---|
| **Code Quality** | JSDoc on all functions · component separation · meaningful naming |
| **Security** | `min`/`max` on all inputs · no `eval` · env-var API key · no user data stored |
| **Efficiency** | `useMemo` for all derived data · pure functions · minimal re-renders |
| **Testing** | 15 unit tests across 5 `describe` blocks via Vitest |
| **Accessibility** | `aria-label` · `role="progressbar"` · `role="tablist"` · `aria-current` · skip link |

---

## 📄 License

MIT © 2026
