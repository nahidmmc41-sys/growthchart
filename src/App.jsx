import React, { useState, useMemo, useEffect, memo } from 'react';

// ==========================================
// 1. INLINE SVG ICON REGISTRY (Zero Dependencies)
// ==========================================
const Icon = ({ size = 24, className = "", children, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    {children}
  </svg>
);

const AlertTriangle = (props) => <Icon {...props}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></Icon>;
const Activity = (props) => <Icon {...props}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></Icon>;
const CheckCircle = (props) => <Icon {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></Icon>;
const Globe = (props) => <Icon {...props}><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/></Icon>;
const Stethoscope = (props) => <Icon {...props}><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></Icon>;
const Loader2 = (props) => <Icon {...props}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></Icon>;
const Lock = (props) => <Icon {...props}><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></Icon>;
const Printer = (props) => <Icon {...props}><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></Icon>;
const Coins = (props) => <Icon {...props}><circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/></Icon>;
const Star = (props) => <Icon {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></Icon>;
const FileText = (props) => <Icon {...props}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></Icon>;
const BookOpen = (props) => <Icon {...props}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></Icon>;
const Info = (props) => <Icon {...props}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></Icon>;

// ==========================================
// 2. ELITE CSS & ANIMATION REGISTRY
// ==========================================
const premiumStyles = `
  /* Fallback hidden utility to prevent FOUC before Tailwind loads */
  .hidden { display: none !important; }

  @keyframes ios-spring {
    0% { transform: scale(1); }
    40% { transform: scale(1.12); }
    70% { transform: scale(0.95); }
    100% { transform: scale(1); }
  }
  .ios-alert-ping {
    animation: ios-spring 2s cubic-bezier(0.175, 0.885, 0.32, 1.275) infinite;
    transform-box: fill-box;
    transform-origin: center;
  }
  .glass-panel {
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
  }
  .premium-shadow {
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.04), 0 2px 8px rgba(0, 0, 0, 0.02);
  }
  .smooth-path { transition: d 0.5s cubic-bezier(0.25, 1, 0.5, 1); }
  
  /* Print-Specific Optimization */
  @media print {
    body { background: white !important; margin: 0 !important; padding: 0 !important; }
    .no-print { display: none !important; }
    .print-full { grid-column: span 12 !important; width: 100% !important; margin: 0 !important; }
    .premium-shadow { box-shadow: none !important; border: 1px solid #e2e8f0 !important; }
    .glass-panel { background: white !important; backdrop-filter: none !important; }
    .print-break-inside-avoid { break-inside: avoid; }
    .print-header { display: flex !important; justify-content: space-between; border-bottom: 2px solid #0f172a; padding-bottom: 12px; margin-bottom: 24px; }
  }
`;

// ==========================================
// 3. CLINICAL REFERENCE DATA (LMS)
// ==========================================
const GROWTH_DATA = {
  cdc: {
    male: [
      { age: 24, L: 1.0, M: 88.59, S: 0.0430 }, { age: 48, L: 1.0, M: 103.32, S: 0.0445 },
      { age: 72, L: 1.0, M: 115.18, S: 0.0455 }, { age: 96, L: 1.0, M: 125.22, S: 0.0463 },
      { age: 120, L: 1.0, M: 134.70, S: 0.0471 }, { age: 144, L: 1.0, M: 144.80, S: 0.0483 },
      { age: 168, L: 1.0, M: 157.60, S: 0.0506 }, { age: 192, L: 1.0, M: 169.60, S: 0.0508 },
      { age: 216, L: 1.0, M: 175.20, S: 0.0488 }, { age: 240, L: 1.0, M: 176.70, S: 0.0471 }
    ],
    female: [
      { age: 24, L: 1.0, M: 87.20, S: 0.0435 }, { age: 48, L: 1.0, M: 101.60, S: 0.0447 },
      { age: 72, L: 1.0, M: 113.30, S: 0.0455 }, { age: 96, L: 1.0, M: 123.50, S: 0.0463 },
      { age: 120, L: 1.0, M: 134.00, S: 0.0475 }, { age: 144, L: 1.0, M: 146.40, S: 0.0489 },
      { age: 168, L: 1.0, M: 157.60, S: 0.0475 }, { age: 192, L: 1.0, M: 162.60, S: 0.0450 },
      { age: 216, L: 1.0, M: 163.30, S: 0.0435 }, { age: 240, L: 1.0, M: 163.40, S: 0.0426 }
    ]
  },
  who: {
    male: [
      { age: 0, L: 1.0, M: 49.88, S: 0.0379 }, { age: 6, L: 1.0, M: 67.61, S: 0.0332 },
      { age: 12, L: 1.0, M: 75.76, S: 0.0341 }, { age: 18, L: 1.0, M: 82.20, S: 0.0357 },
      { age: 24, L: 1.0, M: 87.11, S: 0.0378 }
    ],
    female: [
      { age: 0, L: 1.0, M: 49.14, S: 0.0374 }, { age: 6, L: 1.0, M: 65.73, S: 0.0328 },
      { age: 12, L: 1.0, M: 73.95, S: 0.0339 }, { age: 18, L: 1.0, M: 80.62, S: 0.0360 },
      { age: 24, L: 1.0, M: 85.71, S: 0.0384 }
    ]
  },
  iap: {
    male: [
      { age: 24, L: 1.0, M: 87.5, S: 0.0410 }, { age: 72, L: 1.0, M: 114.5, S: 0.0450 },
      { age: 120, L: 1.0, M: 136.0, S: 0.0470 }, { age: 168, L: 1.0, M: 160.0, S: 0.0505 },
      { age: 216, L: 1.0, M: 172.5, S: 0.0470 }
    ],
    female: [
      { age: 24, L: 1.0, M: 86.5, S: 0.0420 }, { age: 72, L: 1.0, M: 113.0, S: 0.0450 },
      { age: 120, L: 1.0, M: 135.0, S: 0.0472 }, { age: 168, L: 1.0, M: 155.5, S: 0.0475 },
      { age: 216, L: 1.0, M: 159.5, S: 0.0440 }
    ]
  }
};

const THEMES = {
  success: { bg: 'bg-emerald-50', border: 'border-emerald-200', icon: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-800' },
  warning: { bg: 'bg-amber-50', border: 'border-amber-200', icon: 'text-amber-500', badge: 'bg-amber-100 text-amber-800' },
  danger: { bg: 'bg-rose-50', border: 'border-rose-200', icon: 'text-rose-600', badge: 'bg-rose-100 text-rose-800' },
  locked: { bg: 'bg-slate-50', border: 'border-slate-200', icon: 'text-slate-400', badge: 'bg-slate-200 text-slate-700' }
};

const I18N = {
  en: {
    title: "Clinical Diagnostics Engine", subtitle: "Auxological Evaluation & Neural Percentile Tracking",
    params: "Patient Parameters", standard: "Clinical Standard", sex: "Biological Sex", male: "Male", female: "Female",
    ageMethod: "Age Entry", dob: "Date of Birth", direct: "Chronological Age", yrs: "Years", mos: "Months", ht: "Stature (cm)",
    chart: "Longitudinal Growth Chart", aiNote: "Consultation Note", zscore: "Z-SCORE", perc: "PERCENTILE",
    boundsWarning: "Age out of bounds for selected standard.", export: "Export PDF", unlockAI: "Unlock AI Analysis",
    pointsRequired: "-10 Points", balance: "Balance:", insufficient: "Insufficient Points", lockedDesc: "Get a comprehensive endocrinological evaluation generated by our clinical AI engine.",
    eduTitle: "Understanding Clinical Metrics", eduZScore: "What is a Z-Score?", eduZScoreDesc: "A Z-score indicates how many standard deviations a child's height is from the exact average (median) for their age and sex. A score of 0.0 is the exact average. Scores between -2.0 and +2.0 are considered within typical clinical limits.",
    eduPerc: "Understanding Percentiles", eduPercDesc: "Percentiles compare your child to 100 peers. For example, being at the 25th percentile means the child is taller than 25 out of 100 children, but shorter than the remaining 75. The 50th percentile is the median. Values outside the 3rd to 97th range often warrant clinical review."
  },
  bn: {
    title: "ক্লিনিকাল ডায়াগনস্টিক ইঞ্জিন", subtitle: "উন্নত অক্সোলজিক্যাল মূল্যায়ন",
    params: "রোগীর পরিমাপসমূহ", standard: "ক্লিনিকাল স্ট্যান্ডার্ড", sex: "লিঙ্গ", male: "ছেলে", female: "মেয়ে",
    ageMethod: "বয়স পদ্ধতি", dob: "জন্মতারিখ", direct: "সরাসরি বয়স", yrs: "বছর", mos: "মাস", ht: "উচ্চতা (সেমি)",
    chart: "লংগিটুডিনাল গ্রোথ চার্ট", aiNote: "বিশেষজ্ঞ নোট", zscore: "জেড-স্কোর", perc: "পার্সেন্টাইল",
    boundsWarning: "নির্বাচিত স্ট্যান্ডার্ডের জন্য বয়স সীমার বাইরে।", export: "পিডিএফ এক্সপোর্ট", unlockAI: "এআই বিশ্লেষণ আনলক করুন",
    pointsRequired: "-১০ পয়েন্ট", balance: "ব্যালেন্স:", insufficient: "পর্যাপ্ত পয়েন্ট নেই", lockedDesc: "আমাদের ক্লিনিকাল এআই ইঞ্জিন দ্বারা তৈরি একটি বিস্তৃত এন্ডোক্রিনোলজিক্যাল মূল্যায়ন পান।",
    eduTitle: "ক্লিনিকাল মেট্রিক্স বোঝা", eduZScore: "জেড-স্কোর (Z-Score) কী?", eduZScoreDesc: "একটি জেড-স্কোর নির্দেশ করে যে একটি শিশুর উচ্চতা তার বয়স এবং লিঙ্গের জন্য সঠিক গড় থেকে কত স্ট্যান্ডার্ড ডেভিয়েশন দূরে। ০.০ এর একটি স্কোর হলো সঠিক গড়। -২.০ থেকে +২.০ এর মধ্যবর্তী স্কোরগুলিকে সাধারণ ক্লিনিকাল সীমার মধ্যে বিবেচনা করা হয়।",
    eduPerc: "পার্সেন্টাইল (Percentile) বোঝা", eduPercDesc: "পার্সেন্টাইল আপনার সন্তানকে ১০০ জন সমবয়সীর সাথে তুলনা করে। উদাহরণস্বরূপ, ২৫তম পার্সেন্টাইলে থাকার অর্থ হলো শিশুটি ১০০ জনের মধ্যে ২৫ জনের চেয়ে লম্বা, কিন্তু বাকি ৭৫ জনের চেয়ে খাটো। ৫০তম পার্সেন্টাইল হলো মধ্যম। ৩য় থেকে ৯৭তম সীমার বাইরের মানগুলির প্রায়শই ক্লিনিকাল পর্যালোচনার প্রয়োজন হয়।"
  }
};

// ==========================================
// 4. CORE COMPUTATIONAL LOGIC
// ==========================================
const interpolateLMS = (dataset, age) => {
  const safeAge = isNaN(age) ? dataset[0].age : age;
  if (safeAge <= dataset[0].age) return dataset[0];
  if (safeAge >= dataset[dataset.length - 1].age) return dataset[dataset.length - 1];
  
  const i = dataset.findIndex(d => d.age >= safeAge);
  if (i <= 0) return dataset[0];
  
  const p1 = dataset[i - 1], p2 = dataset[i];
  const t = (safeAge - p1.age) / (p2.age - p1.age);
  return { L: p1.L + t * (p2.L - p1.L), M: p1.M + t * (p2.M - p1.M), S: p1.S + t * (p2.S - p1.S) };
};

const calcPercentile = (z) => {
  if (isNaN(z)) return 0;
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
};

const createSmoothPath = (points) => {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? 0 : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];
    const cp1x = p1.x + (p2.x - p0.x) / 6, cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6, cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
};

// Exponential Backoff API Fetcher
const fetchWithBackoff = async (url, options, signal, retries = 5) => {
  const delays = [1000, 2000, 4000, 8000, 16000];
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, { ...options, signal });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return await res.json();
    } catch (err) {
      if (err.name === 'AbortError') throw err;
      if (i === retries - 1) throw err;
      await new Promise(r => setTimeout(r, delays[i]));
    }
  }
};

// ==========================================
// 5. MEMOIZED UI COMPONENTS
// ==========================================
const InputPanel = memo(({ lang, t, state, setters }) => {
  const { standard, sex, ageMode, dob, directYears, directMonths, heightCm, feet, inches } = state;
  const { setStandard, setSex, setAgeMode, setDob, setDirectYears, setDirectMonths, setHeightCm } = setters;

  return (
    <div className="glass-panel p-6 rounded-3xl premium-shadow border border-slate-200/60 no-print" role="region" aria-label="Patient Input Form">
      <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
        <Activity size={16} aria-hidden="true"/> {t.params}
      </h2>
      <div className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-2.5">{t.standard}</label>
          <div className="flex bg-slate-100/80 p-1 rounded-xl" role="radiogroup" aria-label="Clinical Standard">
            {['cdc', 'who', 'iap'].map(std => (
              <button key={std} role="radio" aria-checked={standard === std} onClick={() => setStandard(std)} className={`flex-1 py-2 rounded-lg text-sm font-bold uppercase transition-all ${standard === std ? 'bg-white shadow-sm text-slate-900 focus:ring-2 focus:ring-cyan-500' : 'text-slate-500 hover:text-slate-700'}`}>{std}</button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2.5">{t.sex}</label>
            <div className="flex bg-slate-100/80 p-1 rounded-xl" role="radiogroup" aria-label="Biological Sex">
              {['male', 'female'].map(s => (
                <button key={s} role="radio" aria-checked={sex === s} onClick={() => setSex(s)} className={`flex-1 py-2 rounded-lg font-bold capitalize transition-all ${sex === s ? 'bg-white shadow-sm text-cyan-600 focus:ring-2 focus:ring-cyan-500' : 'text-slate-500'}`}>{t[s]}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2.5">{t.ageMethod}</label>
            <div className="flex bg-slate-100/80 p-1 rounded-xl" role="radiogroup" aria-label="Age Entry Method">
              <button role="radio" aria-checked={ageMode === 'dob'} onClick={() => setAgeMode('dob')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${ageMode === 'dob' ? 'bg-white shadow-sm text-cyan-600 focus:ring-2 focus:ring-cyan-500' : 'text-slate-500'}`}>DOB</button>
              <button role="radio" aria-checked={ageMode === 'direct'} onClick={() => setAgeMode('direct')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${ageMode === 'direct' ? 'bg-white shadow-sm text-cyan-600 focus:ring-2 focus:ring-cyan-500' : 'text-slate-500'}`}>Age</button>
            </div>
          </div>
        </div>

        {ageMode === 'dob' ? (
          <div>
            <label htmlFor="dob-input" className="block text-xs font-bold text-slate-500 mb-2.5">{t.dob}</label>
            <input id="dob-input" type="date" value={dob} onChange={e => setDob(e.target.value)} className="w-full p-3.5 bg-slate-50/50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-cyan-500 outline-none transition-all" />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="years-input" className="block text-xs font-bold text-slate-500 mb-2.5">{t.yrs}</label>
              <input id="years-input" type="number" min="0" value={directYears} onChange={e => setDirectYears(e.target.value)} className="w-full p-3.5 bg-slate-50/50 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-cyan-500 outline-none" />
            </div>
            <div>
              <label htmlFor="months-input" className="block text-xs font-bold text-slate-500 mb-2.5">{t.mos}</label>
              <input id="months-input" type="number" min="0" max="11" value={directMonths} onChange={e => setDirectMonths(e.target.value)} className="w-full p-3.5 bg-slate-50/50 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-cyan-500 outline-none" />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="height-input" className="block text-xs font-bold text-slate-500 mb-2.5 flex justify-between">
            <span>{t.ht}</span>
            <span className="text-slate-400 font-mono tracking-tight" aria-hidden="true">{feet}&apos; {inches}&quot;</span>
          </label>
          <input id="height-input" type="number" step="0.1" value={heightCm} onChange={e => setHeightCm(e.target.value)} className="w-full p-3.5 bg-slate-50/50 border border-slate-200 rounded-xl font-bold text-xl focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-slate-800" />
        </div>
      </div>
    </div>
  );
});

const ClinicalChart = memo(({ standard, sex, ageMonths, heightCm, isOutOfBounds, severity }) => {
  const activeDataset = GROWTH_DATA[standard][sex];
  const minAge = activeDataset[0].age, maxAge = activeDataset[activeDataset.length - 1].age;
  
  const svgWidth = 800, svgHeight = 460;
  const margin = { top: 40, right: 80, bottom: 50, left: 50 };
  
  const getX = (age) => margin.left + ((age - minAge) / (maxAge - minAge)) * (svgWidth - margin.left - margin.right);
  const getY = (h) => {
    const minY = standard === 'who' ? 40 : 80, maxY = standard === 'who' ? 95 : 190;
    return margin.top + (svgHeight - margin.top - margin.bottom) - ((h - minY) / (maxY - minY)) * (svgHeight - margin.top - margin.bottom);
  };

  const safeAge = isNaN(ageMonths) ? minAge : ageMonths;
  const safeHt = isNaN(heightCm) ? 0 : heightCm;

  return (
    <div className="glass-panel rounded-3xl premium-shadow border border-slate-200/60 overflow-hidden relative print-break-inside-avoid">
      <div className="p-6 pb-2 border-b border-slate-100/50 flex justify-between items-end bg-white/40">
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 tracking-tight">Growth Visualization</h3>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{standard} Reference Array</p>
        </div>
      </div>
      <div className="p-4" aria-label="Interactive Growth Chart" role="img">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto overflow-visible">
          {[...Array(9)].map((_, i) => (
            <line key={i} x1={margin.left + i * ((svgWidth - margin.left - margin.right)/8)} y1={margin.top} x2={margin.left + i * ((svgWidth - margin.left - margin.right)/8)} y2={svgHeight - margin.bottom} stroke="#f1f5f9" />
          ))}
          
          {[
            {z: 1.88, l: "97", w: 1.5, c: "#94a3b8", dash: ""}, {z: 1.28, l: "90", w: 1, c: "#cbd5e1", dash: "4"},
            {z: 0.67, l: "75", w: 1, c: "#cbd5e1", dash: "4"}, {z: 0, l: "50", w: 2.5, c: "#10b981", dash: ""},
            {z: -0.67, l: "25", w: 1, c: "#cbd5e1", dash: "4"}, {z: -1.28, l: "10", w: 1, c: "#cbd5e1", dash: "4"},
            {z: -1.88, l: "3", w: 1.5, c: "#94a3b8", dash: ""}
          ].map(perc => {
            const points = activeDataset.map(d => ({ x: getX(d.age), y: getY(d.M * Math.pow((1 + d.L * d.S * perc.z), (1/d.L))) }));
            return (
              <g key={`c-${perc.l}`}>
                <path d={createSmoothPath(points)} fill="none" stroke={perc.c} strokeWidth={perc.w} strokeDasharray={perc.dash} className="smooth-path" strokeLinecap="round" />
                <rect x={points[points.length-1].x + 4} y={points[points.length-1].y - 9} width="24" height="18" fill="rgba(255,255,255,0.8)" rx="4"/>
                <text x={points[points.length-1].x + 6} y={points[points.length-1].y + 4} fill={perc.c} fontSize="11" fontWeight="800" fontFamily="system-ui">{perc.l}</text>
              </g>
            );
          })}

          {!isOutOfBounds && (
            <g transform={`translate(${getX(safeAge)}, ${getY(safeHt)})`} className={`transition-transform duration-500 ease-out ${severity === 'danger' ? 'text-rose-500 ios-alert-ping' : (severity === 'warning' ? 'text-amber-500' : 'text-cyan-500')}`} fill="currentColor">
              <circle cx="0" cy="0" r="5" className="shadow-lg" />
              <circle cx="0" cy="0" r="14" fillOpacity="0.15" />
              <line x1="-12" y1="0" x2="-6" y2="0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="6" y1="0" x2="12" y2="0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="0" y1="-12" x2="0" y2="-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="0" y1="6" x2="0" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
});

const EducationModule = memo(({ t }) => (
  <div className="grid md:grid-cols-2 gap-6 mt-6 print-break-inside-avoid">
    <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col gap-3">
      <div className="flex items-center gap-2 text-cyan-600 mb-1">
        <Info size={20} strokeWidth={2.5}/>
        <h3 className="font-extrabold text-slate-800">{t.eduZScore}</h3>
      </div>
      <p className="text-sm text-slate-600 leading-relaxed font-medium">{t.eduZScoreDesc}</p>
    </div>
    <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col gap-3">
      <div className="flex items-center gap-2 text-purple-600 mb-1">
        <BookOpen size={20} strokeWidth={2.5}/>
        <h3 className="font-extrabold text-slate-800">{t.eduPerc}</h3>
      </div>
      <p className="text-sm text-slate-600 leading-relaxed font-medium">{t.eduPercDesc}</p>
    </div>
  </div>
));

// ==========================================
// 6. MAIN APPLICATION
// ==========================================
const GrowthIQApp = () => {
  const [lang, setLang] = useState('en');
  const [standard, setStandard] = useState('cdc');
  const [sex, setSex] = useState('male');
  const [ageMode, setAgeMode] = useState('direct');
  const [dob, setDob] = useState('2016-01-01');
  const [directYears, setDirectYears] = useState("10");
  const [directMonths, setDirectMonths] = useState("0");
  const [heightCm, setHeightCm] = useState("138.5");
  
  // Premium User State
  const [userPoints, setUserPoints] = useState(50);
  const [aiReport, setAiReport] = useState(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const ageMonths = useMemo(() => {
    if (ageMode === 'direct') return (parseInt(directYears, 10) || 0) * 12 + (parseInt(directMonths, 10) || 0);
    const start = new Date(dob);
    if (isNaN(start.getTime())) return 0;
    return Math.max(0, Math.floor((new Date('2026-06-18') - start) / (1000 * 60 * 60 * 24 * 30.4375))) || 0;
  }, [ageMode, dob, directYears, directMonths]);

  const activeDataset = GROWTH_DATA[standard][sex];
  const isOutOfBounds = isNaN(ageMonths) || ageMonths < activeDataset[0].age || ageMonths > activeDataset[activeDataset.length - 1].age;
  const hVal = parseFloat(heightCm) || 0;

  const metrics = useMemo(() => {
    if (isOutOfBounds) return null;
    const p = interpolateLMS(activeDataset, ageMonths);
    if (!p || !p.M) return null;
    const z = (Math.pow(hVal / p.M, p.L) - 1) / (p.L * p.S);
    return { zScore: isNaN(z) ? 0 : z, percentile: calcPercentile(z) * 100 };
  }, [ageMonths, hVal, activeDataset, isOutOfBounds]);

  // Clear AI report if core parameters change (requires re-unlocking)
  useEffect(() => {
    setAiReport(null);
    setErrorMessage("");
  }, [ageMonths, hVal, sex, standard]);

  const handleUnlockAI = async () => {
    if (userPoints < 10) {
      setErrorMessage(I18N[lang].insufficient);
      setTimeout(() => setErrorMessage(""), 3000);
      return;
    }
    if (isOutOfBounds || !metrics) return;

    setUserPoints(prev => prev - 10);
    setIsAiLoading(true);

    const abortController = new AbortController();

    try {
      const payload = {
        contents: [{ role: "user", parts: [{ text: `Assess: ${sex}, Age: ${ageMonths}mo, Std: ${standard}, Ht: ${hVal}cm, Z: ${metrics.zScore.toFixed(2)}, P: ${metrics.percentile.toFixed(2)}. Generate clinical JSON.` }] }],
        systemInstruction: { parts: [{ text: "Act as an elite pediatric endocrinologist. Analyze genetic potential, endocrine risks, and auxological deviation. Return JSON: { title: string, en: string, bn: string, severity: 'success'|'warning'|'danger' }" }] },
        generationConfig: { responseMimeType: "application/json" }
      };

      const apiKey = ""; // API Key provided by execution environment
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
      
      const data = await fetchWithBackoff(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }, abortController.signal);
      
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error("Empty Response");
      
      // Ensure we safely extract JSON, even if wrapped in backticks
      const cleaned = text.replace(new RegExp('^\\s*`{3}(json)?\\s*', 'i'), '').replace(new RegExp('\\s*`{3}\\s*$', 'i'), '').trim();
      setAiReport(JSON.parse(cleaned));
    } catch (err) {
      if (err.name === 'AbortError') return;
      // Fallback response guarantees value for spent points if API fails
      const sev = metrics.zScore <= -1.88 || metrics.zScore >= 1.88 ? 'danger' : (metrics.zScore <= -1.28 || metrics.zScore >= 1.28 ? 'warning' : 'success');
      setAiReport({ title: sev === 'success' ? "Optimal Trajectory" : "Auxological Deviation", en: `Stature is at the ${metrics.percentile.toFixed(1)}th percentile (Z-score: ${metrics.zScore.toFixed(2)}). Monitor clinically.`, bn: `উচ্চতা ${metrics.percentile.toFixed(1)} পার্সেন্টাইলে। পর্যবেক্ষণ প্রয়োজন।`, severity: sev });
    } finally {
      setIsAiLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const t = I18N[lang];
  
  // Determine Box Theme: Out of bounds > Locked > Generated AI Theme
  const activeTheme = isOutOfBounds ? THEMES.warning : (!aiReport && !isAiLoading ? THEMES.locked : (aiReport ? THEMES[aiReport.severity] : THEMES.success));
  
  const displayTitle = typeof aiReport?.title === 'string' ? aiReport.title : "Evaluating Trajectory";
  const displayContent = typeof aiReport?.[lang] === 'string' ? aiReport[lang] : (aiReport?.[lang] ? JSON.stringify(aiReport[lang]) : "");

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-8 font-sans text-slate-900 selection:bg-blue-100">
      <style>{premiumStyles}</style>
      
      {/* Hidden Print Header */}
      <div className="hidden print-header" aria-hidden="true">
        <div>
          <h1 className="text-2xl font-bold">Growth IQ Enterprise</h1>
          <p className="text-sm text-slate-500">Clinical Growth Assessment Report</p>
        </div>
        <div className="text-right text-sm">
          <p><strong>Standard:</strong> {standard.toUpperCase()}</p>
          <p><strong>Patient:</strong> {sex === 'male' ? 'Male' : 'Female'} • Age: {Math.floor(ageMonths/12)}y {ageMonths%12}m</p>
          <p><strong>Height:</strong> {hVal}cm</p>
        </div>
      </div>

      <main className="max-w-[1200px] mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 no-print">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-4 shadow-sm" aria-label="Enterprise Status">
              <Star size={12} className="text-amber-400 fill-amber-400" aria-hidden="true" /> Premium Enterprise
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">{t.title}</h1>
            <p className="text-slate-500 mt-2 font-medium">{t.subtitle}</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Premium Points Balance */}
            <div className="flex items-center gap-2 bg-amber-50 px-4 py-2.5 rounded-2xl border border-amber-200/60 shadow-sm text-amber-800" title="Account Balance">
              <Coins size={16} aria-hidden="true" />
              <span className="text-sm font-bold">{t.balance} {userPoints}</span>
            </div>
            
            {/* Print Export Button */}
            <button onClick={handlePrint} className="flex items-center gap-2 bg-white/80 hover:bg-slate-50 active:scale-95 transition-all px-4 py-2.5 rounded-2xl border border-slate-200/60 shadow-sm text-slate-700 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-slate-400">
              <Printer size={16} aria-hidden="true" /> <span className="hidden sm:inline">{t.export}</span>
            </button>

            {/* Language Switch */}
            <div className="flex items-center gap-2 bg-white/80 px-4 py-2.5 rounded-2xl border border-slate-200/60 shadow-sm focus-within:ring-2 focus-within:ring-slate-400">
              <Globe size={16} className="text-slate-400" aria-hidden="true" />
              <select aria-label="Select Language" value={lang} onChange={(e) => setLang(e.target.value)} className="bg-transparent text-sm font-bold text-slate-700 outline-none cursor-pointer">
                <option value="en">EN</option>
                <option value="bn">BN</option>
              </select>
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 no-print">
            <InputPanel 
              lang={lang} t={t} 
              state={{ standard, sex, ageMode, dob, directYears, directMonths, heightCm, feet: Math.floor(hVal / 30.48), inches: Math.round((hVal % 30.48) / 2.54) }}
              setters={{ setStandard, setSex, setAgeMode, setDob, setDirectYears, setDirectMonths, setHeightCm }}
            />
          </div>

          <div className="lg:col-span-8 print-full flex flex-col gap-8">
            <section className={`p-6 md:p-8 rounded-3xl border transition-all duration-700 ease-in-out premium-shadow ${activeTheme.bg} ${activeTheme.border} relative overflow-hidden print-break-inside-avoid`} aria-live="polite">
              
              {isOutOfBounds ? (
                <div className="flex flex-col items-center justify-center py-6 text-amber-600">
                  <AlertTriangle size={48} className="mb-4 opacity-80" aria-hidden="true" />
                  <h2 className="text-xl font-bold tracking-tight text-center">{t.boundsWarning}</h2>
                </div>
              ) : (!aiReport && !isAiLoading ? (
                // Premium Paywall State
                <div className="flex flex-col items-center text-center justify-center py-8 no-print">
                  <div className="w-16 h-16 bg-cyan-50 text-cyan-600 rounded-full flex items-center justify-center mb-4">
                    <Lock size={28} strokeWidth={2.5} aria-hidden="true"/>
                  </div>
                  <h2 className="text-xl font-bold text-slate-800 mb-2">{t.unlockAI}</h2>
                  <p className="text-slate-500 text-sm max-w-sm mb-6 leading-relaxed">{t.lockedDesc}</p>
                  
                  <button 
                    onClick={handleUnlockAI}
                    className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 active:scale-95 transition-all text-white px-6 py-3 rounded-xl font-bold shadow-md focus:outline-none focus:ring-4 focus:ring-cyan-300"
                  >
                    <FileText size={18} aria-hidden="true" /> {t.unlockAI} <span className="opacity-75 font-normal ml-1">({t.pointsRequired})</span>
                  </button>
                  {errorMessage && <p className="text-rose-500 text-sm font-bold mt-4 animate-pulse">{errorMessage}</p>}
                </div>
              ) : (
                // Generated AI Report State
                <div className="flex flex-col md:flex-row gap-6">
                  <div className={`shrink-0 mt-1 ${activeTheme.icon} transition-colors duration-500`}>
                    {isAiLoading ? <Loader2 size={36} className="animate-spin opacity-40" aria-hidden="true" /> : (aiReport?.severity === 'success' ? <CheckCircle size={36} strokeWidth={2.5} aria-hidden="true"/> : <AlertTriangle size={36} strokeWidth={2.5} aria-hidden="true"/>)}
                  </div>
                  
                  <div className="w-full space-y-4">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-black/5 pb-4 gap-4">
                      <div>
                        <h2 className="font-extrabold text-xl text-slate-900 tracking-tight">
                          {isAiLoading ? "Consulting AI Endocrine Logic..." : displayTitle}
                        </h2>
                      </div>
                      {!isAiLoading && metrics && (
                        <div className="flex flex-wrap gap-2 shrink-0">
                          <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-black/5 ${activeTheme.badge}`} aria-label={`Z-Score: ${metrics.zScore.toFixed(2)}`}>
                            Z: {metrics.zScore.toFixed(2)}
                          </span>
                          <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-black/5 ${activeTheme.badge}`} aria-label={`Percentile: ${metrics.percentile.toFixed(1)}`}>
                            {metrics.percentile.toFixed(1)}TH %
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="min-h-[60px]">
                      {isAiLoading ? (
                        <div className="space-y-2 animate-pulse pt-1" aria-busy="true">
                          <div className="h-3 bg-black/5 rounded w-full"></div>
                          <div className="h-3 bg-black/5 rounded w-full"></div>
                          <div className="h-3 bg-black/5 rounded w-5/6"></div>
                        </div>
                      ) : (
                        <p className="text-[14px] font-medium text-slate-800 leading-relaxed tracking-wide">
                          {displayContent}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </section>

            <ClinicalChart standard={standard} sex={sex} ageMonths={ageMonths} heightCm={hVal} isOutOfBounds={isOutOfBounds} severity={aiReport?.severity} />
            
            {/* Integrated Educational Module */}
            <EducationModule t={t} />
          </div>
        </div>
      </main>
    </div>
  );
}

// ==========================================
// 7. TAILWIND INJECTION WRAPPER
// ==========================================
export default function TailwindWrapper() {
  const [isTailwindLoaded, setIsTailwindLoaded] = useState(false);

  useEffect(() => {
    // If Tailwind is already loaded (e.g. Next.js/Vite environment with tailwind installed)
    if (document.getElementById('tailwind-cdn') || document.querySelector('style[data-vite-dev-id$="tailwind.css"]')) {
      setIsTailwindLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.id = 'tailwind-cdn';
    script.src = 'https://cdn.tailwindcss.com';
    script.onload = () => {
      // Configure Apple-like System Fonts for the CDN
      if (window.tailwind) {
        window.tailwind.config = {
          theme: {
            extend: {
              fontFamily: {
                sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
              }
            }
          }
        };
      }
      setIsTailwindLoaded(true);
    };
    document.head.appendChild(script);
  }, []);

  if (!isTailwindLoaded) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'sans-serif', color: '#64748b' }}>
        Loading UI Framework...
      </div>
    );
  }

  return <GrowthIQApp />;
}