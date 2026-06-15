// ─── Benchmarks (tonnes CO₂e per person per year) ───────────────────────────
export const INDIA_AVG  = 1.9;
export const GLOBAL_AVG = 4.7;
export const PARIS_TARGET = 2.0;

// ─── Category metadata ───────────────────────────────────────────────────────
export const CAT = {
  transport: { label: 'Transport',   icon: '🚗', color: '#f97316' },
  home:      { label: 'Home Energy', icon: '🏠', color: '#3b82f6' },
  food:      { label: 'Food & Diet', icon: '🥗', color: '#22c55e' },
  shopping:  { label: 'Shopping',    icon: '🛍️', color: '#a855f7' },
};

// ─── Eco-grade thresholds ────────────────────────────────────────────────────
export const getGrade = (v) =>
  v <= 1   ? { g: 'A+', c: '#16a34a', bg: '#dcfce7' } :
  v <= 1.5 ? { g: 'A',  c: '#22c55e', bg: '#f0fdf4' } :
  v <= 2.5 ? { g: 'B',  c: '#84cc16', bg: '#f7fee7' } :
  v <= 4   ? { g: 'C',  c: '#ca8a04', bg: '#fefce8' } :
  v <= 6   ? { g: 'D',  c: '#f97316', bg: '#fff7ed' } :
             { g: 'F',  c: '#dc2626', bg: '#fef2f2' };

// ─── Calculator steps ────────────────────────────────────────────────────────
export const STEPS = [
  { id: 'transport', label: 'Transport', icon: '🚗' },
  { id: 'home',      label: 'Home',      icon: '🏠' },
  { id: 'food',      label: 'Food',      icon: '🥗' },
  { id: 'shopping',  label: 'Shopping',  icon: '🛍️' },
];

// ─── Default form values ─────────────────────────────────────────────────────
export const DEFAULT_FORM = {
  transport: {
    carType: 'petrol',
    weeklyCarKm: 80,
    weeklyMotoKm: 0,
    weeklyBusKm: 10,
    weeklyTrainKm: 20,
    shortFlights: 2,
    longFlights: 0,
  },
  home: {
    electricityKwh: 120,
    gasM3: 0,
    lpgKg: 7,
    renewable: 'none',
  },
  food: {
    dietType: 'mixed',
    beef: 1,
    lamb: 0,
    pork: 0,
    chicken: 4,
    fish: 2,
    waste: 'medium',
  },
  shopping: {
    clothing: 12,
    electronics: 1,
    online: 3,
    recycling: 'sometimes',
  },
};

// ─── Action plan content ─────────────────────────────────────────────────────
export const ACTIONS = {
  transport: [
    {
      icon: '🚌',
      title: 'Switch to public transport',
      impact: 'High',
      saving: '1.5–2 t/yr',
      tip: 'Replacing 2 car commutes/week with metro or bus saves ~200 kg CO₂/month.',
    },
    {
      icon: '⚡',
      title: 'Switch to an electric vehicle',
      impact: 'High',
      saving: '1–1.5 t/yr',
      tip: "EVs emit ~75% less CO₂ than petrol cars on India's current electricity grid.",
    },
    {
      icon: '🚲',
      title: 'Cycle trips under 5 km',
      impact: 'Medium',
      saving: '0.3–0.5 t/yr',
      tip: 'Zero emissions — and often faster than driving in city traffic.',
    },
    {
      icon: '✈️',
      title: 'Avoid long-haul flights',
      impact: 'High',
      saving: '1–2 t/flight',
      tip: 'One return long-haul flight ≈ driving a car for 3 months. Prefer train or video calls.',
    },
    {
      icon: '🚗',
      title: 'Carpool with colleagues',
      impact: 'Medium',
      saving: '0.5–1 t/yr',
      tip: 'One extra passenger halves your per-person commute emissions instantly.',
    },
  ],
  home: [
    {
      icon: '☀️',
      title: 'Install rooftop solar',
      impact: 'High',
      saving: '0.5–1.5 t/yr',
      tip: "A 2 kW system covers ~70% of an average Indian home's electricity needs.",
    },
    {
      icon: '❄️',
      title: 'Set AC to 24°C',
      impact: 'Medium',
      saving: '0.1–0.3 t/yr',
      tip: 'Each 1°C rise in AC setpoint saves ~6% of cooling energy.',
    },
    {
      icon: '💡',
      title: 'Switch all bulbs to LED',
      impact: 'Low',
      saving: '0.05–0.15 t/yr',
      tip: 'LEDs use 75% less energy and last 25× longer than incandescent bulbs.',
    },
    {
      icon: '🔌',
      title: 'Unplug standby appliances',
      impact: 'Low',
      saving: '0.05–0.1 t/yr',
      tip: 'Standby power can represent 10–15% of total home electricity use.',
    },
  ],
  food: [
    {
      icon: '🥗',
      title: 'Two plant-based days per week',
      impact: 'High',
      saving: '0.3–0.8 t/yr',
      tip: "Going plant-based 2 days/week saves as much CO₂ as not driving for 2 months.",
    },
    {
      icon: '🥩',
      title: 'Replace beef with chicken or lentils',
      impact: 'High',
      saving: '0.5–1.5 t/yr',
      tip: 'Beef produces ~20× more CO₂ per kg than vegetables — a huge lever.',
    },
    {
      icon: '♻️',
      title: 'Cut food waste by 50%',
      impact: 'Medium',
      saving: '0.1–0.3 t/yr',
      tip: "Plan meals weekly, freeze surplus, and compost what you can't eat.",
    },
    {
      icon: '🏪',
      title: 'Buy local & seasonal produce',
      impact: 'Low',
      saving: '0.05–0.2 t/yr',
      tip: 'Local food skips long-distance refrigerated transport emissions.',
    },
  ],
  shopping: [
    {
      icon: '♻️',
      title: 'Buy second-hand clothing',
      impact: 'High',
      saving: '0.2–0.5 t/yr',
      tip: "Second-hand fashion saves 70–80% of new clothing's manufacturing carbon.",
    },
    {
      icon: '🔧',
      title: 'Repair before replacing',
      impact: 'Medium',
      saving: '0.1–0.3 t/yr',
      tip: "Doubling a phone's lifespan halves its total lifetime manufacturing emissions.",
    },
    {
      icon: '📦',
      title: 'Batch and schedule deliveries',
      impact: 'Low',
      saving: '0.05–0.1 t/yr',
      tip: 'Group orders and choose standard (not same-day) delivery options.',
    },
    {
      icon: '🌿',
      title: 'Choose sustainable brands',
      impact: 'Medium',
      saving: '0.1–0.2 t/yr',
      tip: 'Look for B-Corp certified companies with science-based emissions targets.',
    },
  ],
};
