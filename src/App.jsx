import React, { useState, useEffect, useMemo } from 'react';
import {
  Rocket,
  TrendingUp,
  Users,
  Sparkles,
  Sliders,
  Sun,
  Moon,
  HelpCircle,
  Check,
  X,
  Search,
  Download,
  RefreshCw,
  Play,
  Pause,
  Layers,
  Activity,
  Share2,
  Award,
  ArrowUpRight,
  ChevronRight,
  Zap,
  DollarSign,
  Target,
  MessageSquare,
  Copy
} from 'lucide-react';

// ============================================================================
// 1. STARTUP SANDBOX PRESETS, PRICING TIERS & GTM EXPERIMENT CATALOGS
// ============================================================================
const STORAGE_KEY = 'pulseforge_os_growth_lab_v1';

const STARTUP_ARCHETYPE_PRESETS = [
  {
    id: 'b2b-agent',
    label: 'B2B AI Agent SaaS',
    defaultName: 'Acme AI Studio',
    kFactor: 1.24,
    conversionPct: 11.5,
    churnPct: 2.1,
    adSpendK: 24,
    starterPrice: 29,
    proPrice: 89,
    enterprisePrice: 290,
    aiMarginPct: 82
  },
  {
    id: 'consumer-ai',
    label: 'Consumer AI Mobile App',
    defaultName: 'AuraSnap AI',
    kFactor: 1.52,
    conversionPct: 8.0,
    churnPct: 4.4,
    adSpendK: 36,
    starterPrice: 19,
    proPrice: 49,
    enterprisePrice: 149,
    aiMarginPct: 76
  },
  {
    id: 'dev-api',
    label: 'Developer API Infrastructure',
    defaultName: 'VectorPulse API',
    kFactor: 1.12,
    conversionPct: 14.0,
    churnPct: 1.6,
    adSpendK: 18,
    starterPrice: 39,
    proPrice: 129,
    enterprisePrice: 440,
    aiMarginPct: 86
  }
];

const INITIAL_GTM_EXPERIMENTS = [
  {
    id: 'EXP-101',
    title: 'Interactive Sandboxed Demo Embed on Docs & Pricing',
    channel: 'Interactive Demo Embeds',
    liftMetric: '+34% Trial-to-Paid Lift',
    status: 'Scaling',
    owner: 'PLG Growth Pod'
  },
  {
    id: 'EXP-102',
    title: 'Daily 35-Second Video Looms & Build-in-Public Threads',
    channel: 'X / Contra Build-in-Public',
    liftMetric: '18.4k Organic Signups',
    status: 'Scaling',
    owner: 'Founder Studio'
  },
  {
    id: 'EXP-103',
    title: 'Live AI Workflow Benchmark & ROI Calculator Pages',
    channel: 'Programmatic SEO',
    liftMetric: '+62% High-Intent Inbound',
    status: 'Testing',
    owner: 'Demand Gen'
  },
  {
    id: 'EXP-104',
    title: 'Shared Workspace Artifacts with "Built with PulseForge" Badge',
    channel: 'Referral Loop',
    liftMetric: '0.42x Viral Loop Multiplier',
    status: 'Scaling',
    owner: 'Viral Eng'
  },
  {
    id: 'EXP-105',
    title: 'Interactive Tier Configurator & AI Credit Estimator',
    channel: 'Interactive Demo Embeds',
    liftMetric: '+22% Pro & Team Upgrades',
    status: 'Completed',
    owner: 'Revenue Ops'
  },
  {
    id: 'EXP-106',
    title: 'Founder Scorecard Share Card & Team Invite Rewards',
    channel: 'Referral Loop',
    liftMetric: '2.3x Invite Acceptance',
    status: 'Testing',
    owner: 'Growth Squad'
  }
];

// ============================================================================
// 2. CURRENCY & METRIC FORMATTING HELPERS
// ============================================================================
function formatCurrency(val) {
  return '$' + Math.round(val).toLocaleString('en-US');
}

function formatArrCompact(val) {
  if (Math.abs(val) >= 1000000) {
    return (val < 0 ? '-$' : '$') + (Math.abs(val) / 1000000).toFixed(2) + 'M';
  }
  if (Math.abs(val) >= 1000) {
    return (val < 0 ? '-$' : '$') + Math.round(Math.abs(val) / 1000) + 'k';
  }
  return formatCurrency(val);
}

// ============================================================================
// 3. INTERACTIVE SVG VIRAL LOOP TOPOLOGY & 24-MONTH ARR TRAJECTORY CHARTS
// ============================================================================
function ViralLoopTopologySVG({ kFactor, launchSpikeActive, isDaylightUI }) {
  const intensity = Math.min(1.6, Math.max(0.35, kFactor / 1.1));
  const loopColor = launchSpikeActive ? '#EC4899' : '#8B5CF6';

  const nodes = [
    { id: 'signup', label: '1. Signup', sub: 'Instant Sandbox', x: 96, y: 120, color: '#38BDF8' },
    { id: 'aha', label: '2. Aha! Moment', sub: 'First Output <60s', x: 255, y: 54, color: '#10B981' },
    { id: 'artifact', label: '3. Shared Artifact', sub: 'Live Link / Export', x: 414, y: 120, color: loopColor },
    { id: 'invite', label: '4. New Invites', sub: `K = ${kFactor.toFixed(2)} Loop`, x: 255, y: 186, color: '#EC4899' }
  ];

  return (
    <div
      className={`w-full rounded-2xl border p-3 ${
        isDaylightUI ? 'bg-slate-50 border-slate-200' : 'bg-[#080B14] border-slate-800/90'
      }`}
    >
      <div className="flex items-center justify-between mb-1.5 px-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-violet-400">
          PLG Viral Loop Topology
        </span>
        <span
          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
            launchSpikeActive
              ? 'bg-pink-500/15 border-pink-400/50 text-pink-400'
              : 'bg-violet-500/15 border-violet-400/40 text-violet-400'
          }`}
        >
          K = {kFactor.toFixed(2)} {kFactor >= 1.0 ? '• Viral Compounding' : '• Assisted PLG'}
        </span>
      </div>

      <svg
        viewBox="0 0 510 236"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Interactive Product-Led Growth Referral and Viral Loop Diagram"
      >
        {/* Loop Connector Paths */}
        <path
          d="M 142 104 Q 186 58 208 54"
          fill="none"
          stroke="#38BDF8"
          strokeWidth={1.8 + intensity * 0.6}
          strokeDasharray="5 4"
        />
        <path
          d="M 302 54 Q 344 58 368 104"
          fill="none"
          stroke="#10B981"
          strokeWidth={1.8 + intensity * 0.6}
          strokeDasharray="5 4"
        />
        <path
          d="M 368 138 Q 344 182 302 186"
          fill="none"
          stroke={loopColor}
          strokeWidth={2 + intensity * 0.8}
          strokeDasharray="5 4"
        />
        <path
          d="M 208 186 Q 186 182 142 138"
          fill="none"
          stroke="#EC4899"
          strokeWidth={2 + intensity * 0.8}
          strokeDasharray="5 4"
        />

        {/* Animated Referral Pulses along Viral Loop */}
        <circle r={3.5 + intensity * 1.2} fill="#10B981">
          <animateMotion
            dur={`${Math.max(1.8, 3.8 / intensity)}s`}
            repeatCount="indefinite"
            path="M 142 104 Q 186 58 208 54 Q 255 50 302 54 Q 344 58 368 104 Q 372 130 368 138 Q 344 182 302 186 Q 255 190 208 186 Q 186 182 142 138 Z"
          />
        </circle>
        <circle r={3 + intensity} fill={loopColor}>
          <animateMotion
            begin="1.2s"
            dur={`${Math.max(1.8, 3.8 / intensity)}s`}
            repeatCount="indefinite"
            path="M 142 104 Q 186 58 208 54 Q 255 50 302 54 Q 344 58 368 104 Q 372 130 368 138 Q 344 182 302 186 Q 255 190 208 186 Q 186 182 142 138 Z"
          />
        </circle>

        {/* Viral Loop Stage Nodes */}
        {nodes.map((node) => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r={20 + intensity * 3}
              fill={node.color}
              opacity="0.14"
            />
            <rect
              x={node.x - 54}
              y={node.y - 21}
              width="108"
              height="42"
              rx="10"
              fill={isDaylightUI ? '#FFFFFF' : '#0C101B'}
              stroke={node.color}
              strokeWidth="1.6"
            />
            <text
              x={node.x}
              y={node.y - 4}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="bold"
              fontFamily="monospace"
              fill={isDaylightUI ? '#0F172A' : '#F8FAFC'}
            >
              {node.label}
            </text>
            <text
              x={node.x}
              y={node.y + 10}
              textAnchor="middle"
              fontSize="8"
              fontFamily="monospace"
              fill={node.color}
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function ArrTrajectoryChartSVG({
  monthlySeries,
  startupName,
  isDaylightUI
}) {
  const [hoverIdx, setHoverIdx] = useState(null);

  const W = 740;
  const H = 290;
  const padL = 62;
  const padR = 24;
  const padT = 26;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxArr = Math.max(1000000, ...monthlySeries.map((d) => d.totalArr));

  const getX = (idx) => padL + (idx / Math.max(1, monthlySeries.length - 1)) * plotW;
  const getY = (val) => padT + ((maxArr - Math.max(0, val)) / maxArr) * plotH;

  const totalPoints = monthlySeries
    .map((d, i) => `${getX(i).toFixed(1)},${getY(d.totalArr).toFixed(1)}`)
    .join(' ');

  const organicPoints = monthlySeries
    .map((d, i) => `${getX(i).toFixed(1)},${getY(d.organicArr).toFixed(1)}`)
    .join(' ');

  const totalArea = `${getX(0).toFixed(1)},${(padT + plotH).toFixed(1)} ${totalPoints} ${getX(
    monthlySeries.length - 1
  ).toFixed(1)},${(padT + plotH).toFixed(1)}`;

  const activePoint =
    hoverIdx !== null && monthlySeries[hoverIdx]
      ? monthlySeries[hoverIdx]
      : monthlySeries[monthlySeries.length - 1];
  const activeIndex =
    hoverIdx !== null && monthlySeries[hoverIdx] ? hoverIdx : monthlySeries.length - 1;

  return (
    <div
      className={`w-full rounded-2xl border p-4 ${
        isDaylightUI ? 'bg-white border-slate-200' : 'bg-[#080B14] border-slate-800'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5 font-semibold text-emerald-500">
            <span className="w-3 h-0.5 bg-emerald-500 inline-block" />
            <span>Total Projected ARR ({startupName || 'Acme AI Studio'})</span>
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-violet-400">
            <span className="w-3 h-0.5 bg-violet-400 inline-block" />
            <span>Organic Viral Loop ARR</span>
          </span>
        </div>

        <span className="font-mono text-[11px] text-sky-400">
          M{activePoint.month}: {formatArrCompact(activePoint.totalArr)} ARR •{' '}
          {activePoint.activeSeats.toLocaleString()} Seats
        </span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block select-none cursor-crosshair"
        onMouseLeave={() => setHoverIdx(null)}
        role="img"
        aria-label="24-Month Organic vs Paid ARR Trajectory Curve"
      >
        <defs>
          <linearGradient id="pulseTotalArrFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(16, 185, 129, 0.32)" />
            <stop offset="100%" stopColor="rgba(16, 185, 129, 0.02)" />
          </linearGradient>
        </defs>

        {/* Horizontal Grid Lines & Y-Axis Labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
          const y = padT + t * plotH;
          const val = maxArr * (1 - t);
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={isDaylightUI ? '#E2E8F0' : '#1E293B'}
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="9.5"
                fontFamily="monospace"
                fill={isDaylightUI ? '#475569' : '#94A3B8'}
              >
                {formatArrCompact(val)}
              </text>
            </g>
          );
        })}

        {/* Total ARR Shaded Area & Growth Emerald Curve */}
        <polygon points={totalArea} fill="url(#pulseTotalArrFill)" />
        <polyline
          fill="none"
          stroke="#10B981"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={totalPoints}
        />

        {/* Organic Viral Loop ARR Curve (Electric Violet) */}
        <polyline
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="2.2"
          strokeDasharray="5 3"
          points={organicPoints}
        />

        {/* Hover Crosshair & Active Data Callout */}
        <line
          x1={getX(activeIndex)}
          y1={padT}
          x2={getX(activeIndex)}
          y2={padT + plotH}
          stroke="#38BDF8"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <circle
          cx={getX(activeIndex)}
          cy={getY(activePoint.totalArr)}
          r="5"
          fill="#10B981"
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />

        {/* X-Axis Month Ticks & Interactive Hover Hit Targets */}
        {monthlySeries.map((d, i) => {
          const x = getX(i);
          const showLabel = i === 0 || i === 5 || i === 11 || i === 17 || i === 23;
          return (
            <g key={d.month}>
              {showLabel && (
                <text
                  x={x}
                  y={H - 12}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fill={isDaylightUI ? '#475569' : '#94A3B8'}
                >
                  M{d.month}
                </text>
              )}
              <rect
                x={x - plotW / 48}
                y={padT}
                width={plotW / 24}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(i)}
              />
            </g>
          );
        })}
      </svg>

      {/* Hover Crosshair Readout Strip */}
      <div className="mt-2 pt-2.5 border-t border-slate-800/30 grid grid-cols-3 gap-2 text-xs font-mono">
        <div>
          <span className="text-[10px] text-slate-400 block">Organic Viral ARR (M{activePoint.month})</span>
          <span className="font-bold text-violet-400">{formatArrCompact(activePoint.organicArr)}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 block">Paid Acquisition ARR</span>
          <span className="font-bold text-sky-400">{formatArrCompact(activePoint.paidArr)}</span>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-slate-400 block">Total Active Seats</span>
          <span className="font-bold text-emerald-500">
            {activePoint.activeSeats.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. MAIN APPLICATION COMPONENT: PULSEFORGE OS
// ============================================================================
export default function App() {
  const initialStored = useMemo(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          themeMode: parsed.themeMode === 'daylight' ? 'daylight' : 'dark',
          startupName:
            typeof parsed.startupName === 'string' && parsed.startupName.trim()
              ? parsed.startupName
              : 'Acme AI Studio',
          kFactor: typeof parsed.kFactor === 'number' ? parsed.kFactor : 1.24,
          conversionPct: typeof parsed.conversionPct === 'number' ? parsed.conversionPct : 11.5,
          churnPct: typeof parsed.churnPct === 'number' ? parsed.churnPct : 2.1,
          adSpendK: typeof parsed.adSpendK === 'number' ? parsed.adSpendK : 24,
          starterPrice: typeof parsed.starterPrice === 'number' ? parsed.starterPrice : 29,
          proPrice: typeof parsed.proPrice === 'number' ? parsed.proPrice : 89,
          enterprisePrice:
            typeof parsed.enterprisePrice === 'number' ? parsed.enterprisePrice : 290,
          annualDiscount: Boolean(parsed.annualDiscount),
          aiMarginPct: typeof parsed.aiMarginPct === 'number' ? parsed.aiMarginPct : 82
        };
      }
    } catch {
      // Fallback cleanly
    }
    return {
      themeMode: 'dark',
      startupName: 'Acme AI Studio',
      kFactor: 1.24,
      conversionPct: 11.5,
      churnPct: 2.1,
      adSpendK: 24,
      starterPrice: 29,
      proPrice: 89,
      enterprisePrice: 290,
      annualDiscount: true,
      aiMarginPct: 82
    };
  }, []);

  // Top Header & Navigation State
  const [activeTab, setActiveTab] = useState('viral'); // 'viral' | 'pricing' | 'scorecard' | 'gtm'
  const [themeMode, setThemeMode] = useState(initialStored.themeMode);
  const [startupName, setStartupName] = useState(initialStored.startupName);
  const [launchSpikeCount, setLaunchSpikeCount] = useState(0);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [toastBanner, setToastBanner] = useState('');

  // Module 1: Viral Loop & 24-Month ARR Sliders
  const [kFactor, setKFactor] = useState(initialStored.kFactor);
  const [conversionPct, setConversionPct] = useState(initialStored.conversionPct);
  const [churnPct, setChurnPct] = useState(initialStored.churnPct);
  const [adSpendK, setAdSpendK] = useState(initialStored.adSpendK);

  // Module 2: SaaS Pricing Tier & AI Credit Elasticity State
  const [starterPrice, setStarterPrice] = useState(initialStored.starterPrice);
  const [proPrice, setProPrice] = useState(initialStored.proPrice);
  const [enterprisePrice, setEnterprisePrice] = useState(initialStored.enterprisePrice);
  const [annualDiscount, setAnnualDiscount] = useState(initialStored.annualDiscount);
  const [aiMarginPct, setAiMarginPct] = useState(initialStored.aiMarginPct);

  // Module 3: Shareable Founder Scorecard & Builder Connect Hub State
  const [copiedScorecard, setCopiedScorecard] = useState(false);
  const [builderScope, setBuilderScope] = useState('Interactive MVP');
  const [builderEmail, setBuilderEmail] = useState('');
  const [builderNotes, setBuilderNotes] = useState('');
  const [builderBriefSent, setBuilderBriefSent] = useState(false);

  // Module 4: GTM Growth Experiments Ledger State
  const [gtmStatusFilter, setGtmStatusFilter] = useState('All');
  const [gtmSearch, setGtmSearch] = useState('');

  // Persist user settings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          themeMode,
          startupName,
          kFactor,
          conversionPct,
          churnPct,
          adSpendK,
          starterPrice,
          proPrice,
          enterprisePrice,
          annualDiscount,
          aiMarginPct
        })
      );
    } catch {
      // Ignore storage quota warnings
    }
  }, [
    themeMode,
    startupName,
    kFactor,
    conversionPct,
    churnPct,
    adSpendK,
    starterPrice,
    proPrice,
    enterprisePrice,
    annualDiscount,
    aiMarginPct
  ]);

  useEffect(() => {
    if (!toastBanner) return;
    const t = setTimeout(() => setToastBanner(''), 3200);
    return () => clearTimeout(t);
  }, [toastBanner]);

  const isDaylightUI = themeMode === 'daylight';

  // ==========================================================================
  // PRICING TIER & BLENDED ARPU CALCULATIONS
  // ==========================================================================
  const pricingMetrics = useMemo(() => {
    const discountMultiplier = annualDiscount ? 0.8 : 1.0;
    const effStarter = Math.round(starterPrice * discountMultiplier);
    const effPro = Math.round(proPrice * discountMultiplier);
    const effEnterprise = Math.round(enterprisePrice * discountMultiplier);

    // Weighted tier conversion mix: 55% Starter, 32% Pro, 13% Enterprise
    const blendedArpu = Number(
      (effStarter * 0.55 + effPro * 0.32 + effEnterprise * 0.13).toFixed(2)
    );

    return {
      effStarter,
      effPro,
      effEnterprise,
      blendedArpu
    };
  }, [annualDiscount, enterprisePrice, proPrice, starterPrice]);

  // ==========================================================================
  // 24-MONTH COMPOUNDING ARR & GROWTH TELEMETRY MODEL
  // ==========================================================================
  const growthModel = useMemo(() => {
    const spikeBoost = 1 + launchSpikeCount * 0.16;
    const convRate = conversionPct / 100;
    const churnRate = churnPct / 100;
    const monthlyAdBudget = adSpendK * 1000;
    const cacPerPaidUser = 48;

    let seats = Math.round(1450 * spikeBoost);
    let organicSeats = Math.round(980 * spikeBoost);
    let paidSeats = seats - organicSeats;

    const series = [];

    for (let m = 1; m <= 24; m++) {
      const monthSpike = m === 1 && launchSpikeCount > 0 ? 1.35 : 1.0;
      const newPaidSeats = Math.round(((monthlyAdBudget / cacPerPaidUser) * (convRate / 0.1)) * monthSpike);
      const viralNewSeats = Math.round(seats * (kFactor * 0.115) * (convRate / 0.1) * monthSpike);

      const retainedOrganic = Math.round(organicSeats * (1 - churnRate * 0.72));
      const retainedPaid = Math.round(paidSeats * (1 - churnRate));

      organicSeats = Math.max(120, retainedOrganic + viralNewSeats);
      paidSeats = Math.max(80, retainedPaid + newPaidSeats);
      seats = organicSeats + paidSeats;

      const organicMrr = organicSeats * pricingMetrics.blendedArpu;
      const paidMrr = paidSeats * pricingMetrics.blendedArpu;
      const totalMrr = organicMrr + paidMrr;

      series.push({
        month: m,
        organicArr: organicMrr * 12,
        paidArr: paidMrr * 12,
        totalArr: totalMrr * 12,
        monthlyNetRevenue: totalMrr * (aiMarginPct / 100),
        activeSeats: seats
      });
    }

    const m24 = series[23];
    const m12 = series[11];
    const yoyVelocity = Number(Math.max(1.2, m24.totalArr / Math.max(1, m12.totalArr)).toFixed(1));
    const organicLiftPct = Number(
      Math.min(94, Math.max(6, (m24.organicArr / Math.max(1, m24.totalArr)) * 100)).toFixed(1)
    );

    const avgMonthlyChurnSeats = Math.max(15, seats * churnRate);
    const ltvDollars = (pricingMetrics.blendedArpu / Math.max(0.005, churnRate)) * (aiMarginPct / 100);
    const ltvCacRatio = Number(Math.max(1.2, ltvDollars / cacPerPaidUser).toFixed(1));
    const paybackMonths = Number(
      Math.max(1.1, cacPerPaidUser / Math.max(1, pricingMetrics.blendedArpu * (aiMarginPct / 100))).toFixed(1)
    );

    const valuationDollars = m24.totalArr * 10;

    return {
      series,
      projectedArr24M: m24.totalArr,
      yoyVelocity,
      organicLiftPct,
      ltvCacRatio,
      paybackMonths,
      valuationDollars,
      monthlyNetRevenue: m24.monthlyNetRevenue,
      monthlyGrossProfit: m24.monthlyNetRevenue * (aiMarginPct / 100),
      activeSeats24M: m24.activeSeats
    };
  }, [
    adSpendK,
    aiMarginPct,
    churnPct,
    conversionPct,
    kFactor,
    launchSpikeCount,
    pricingMetrics.blendedArpu
  ]);

  const filteredExperiments = useMemo(() => {
    return INITIAL_GTM_EXPERIMENTS.filter((exp) => {
      const matchesStatus = gtmStatusFilter === 'All' || exp.status === gtmStatusFilter;
      const q = gtmSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        exp.title.toLowerCase().includes(q) ||
        exp.channel.toLowerCase().includes(q) ||
        exp.liftMetric.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [gtmSearch, gtmStatusFilter]);

  // ==========================================================================
  // INTERACTION HANDLERS
  // ==========================================================================
  const applyArchetypePreset = (preset) => {
    setStartupName(preset.defaultName);
    setKFactor(preset.kFactor);
    setConversionPct(preset.conversionPct);
    setChurnPct(preset.churnPct);
    setAdSpendK(preset.adSpendK);
    setStarterPrice(preset.starterPrice);
    setProPrice(preset.proPrice);
    setEnterprisePrice(preset.enterprisePrice);
    setAiMarginPct(preset.aiMarginPct);
    setToastBanner(`Loaded ${preset.label} archetype for "${preset.defaultName}"`);
  };

  const applyGrowthPreset = (mode) => {
    if (mode === 'ph') {
      setKFactor(1.56);
      setConversionPct(14.5);
      setChurnPct(2.4);
      setAdSpendK(28);
      setLaunchSpikeCount((c) => c + 1);
      setToastBanner('Applied "Product Hunt #1 Viral" preset + spike boost');
    } else if (mode === 'ent') {
      setKFactor(0.92);
      setConversionPct(17.0);
      setChurnPct(1.1);
      setAdSpendK(48);
      setToastBanner('Applied "Enterprise Sales-Led" growth model');
    } else if (mode === 'boot') {
      setKFactor(1.18);
      setConversionPct(13.0);
      setChurnPct(1.5);
      setAdSpendK(6);
      setToastBanner('Applied "Bootstrapped Profitable" growth model');
    }
  };

  const handleSimulateLaunchSpike = () => {
    setLaunchSpikeCount((c) => c + 1);
    setKFactor((k) => Number(Math.min(1.8, k + 0.08).toFixed(2)));
    setToastBanner(`Launch Spike triggered for ${startupName || 'Acme AI Studio'}! Viral K-Factor & ARR boosted`);
  };

  const handleCopyScorecard = () => {
    const summaryText = [
      `🚀 ${startupName || 'Acme AI Studio'} — 2026 Growth Scorecard (PulseForge OS)`,
      `• 24-Mo Projected ARR: ${formatArrCompact(growthModel.projectedArr24M)} (${growthModel.yoyVelocity}x YoY)`,
      `• Viral K-Factor: ${kFactor.toFixed(2)} (${growthModel.organicLiftPct}% Organic ARR Lift)`,
      `• LTV : CAC: ${growthModel.ltvCacRatio}x (${growthModel.paybackMonths} Mo Payback)`,
      `• Est. Valuation: ${formatArrCompact(growthModel.valuationDollars)} @ 10x ARR | Blended ARPU: $${pricingMetrics.blendedArpu}/mo`
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summaryText).catch(() => {});
    }
    setCopiedScorecard(true);
    setToastBanner('Shareable Founder Scorecard summary copied to clipboard');
    setTimeout(() => setCopiedScorecard(false), 2600);
  };

  const handleExportGrowthCsv = () => {
    const rows = [
      ['PULSEFORGE OS — 24-MONTH GROWTH & PRICING MODEL'],
      ['Startup Sandbox Name', startupName || 'Acme AI Studio'],
      ['24-Month Projected ARR', formatArrCompact(growthModel.projectedArr24M)],
      ['Viral K-Factor', kFactor.toFixed(2)],
      ['LTV : CAC Ratio', `${growthModel.ltvCacRatio}x`],
      ['Estimated Valuation (@10x ARR)', formatArrCompact(growthModel.valuationDollars)],
      ['Blended ARPU', `$${pricingMetrics.blendedArpu}/mo`],
      [],
      ['Month', 'Active Seats', 'Organic Viral ARR ($)', 'Paid Acquisition ARR ($)', 'Total ARR ($)', 'Monthly Net Revenue ($)']
    ];

    growthModel.series.forEach((d) => {
      rows.push([
        `M${d.month}`,
        d.activeSeats,
        Math.round(d.organicArr),
        Math.round(d.paidArr),
        Math.round(d.totalArr),
        Math.round(d.monthlyNetRevenue)
      ]);
    });

    const csvString = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(startupName || 'PulseForge').replace(/\s+/g, '-')}-GrowthModel.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setToastBanner('Growth model (.CSV) exported');
  };

  const handleBuilderSubmit = (e) => {
    e.preventDefault();
    setBuilderBriefSent(true);
    setToastBanner(`Project brief (${builderScope}) prepared for ${startupName || 'your startup'}`);
  };

  // Theme Class Helpers
  const pageBg = isDaylightUI ? 'bg-[#F8FAFC] text-slate-900' : 'bg-[#06080E] text-slate-100';
  const headerBg = isDaylightUI
    ? 'bg-white/95 border-slate-200'
    : 'bg-[#06080E]/90 border-slate-800/90';
  const cardBg = isDaylightUI
    ? 'bg-white border-slate-200 shadow-sm'
    : 'bg-[#0C101B] border-slate-800/90 shadow-xl';
  const subPanelBg = isDaylightUI
    ? 'bg-slate-50 border-slate-200'
    : 'bg-[#080B14] border-slate-800/80';
  const mutedText = isDaylightUI ? 'text-slate-500' : 'text-slate-400';

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 overflow-x-hidden flex flex-col ${pageBg}`}
    >
      {/* Toast Notification Banner */}
      {toastBanner && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-emerald-500 text-slate-950 text-xs sm:text-sm font-bold shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastBanner}</span>
        </div>
      )}

      {/* ====================================================================
          TOP FOUNDER STUDIO HEADER & 4 CORE MODULES NAVIGATION
         ==================================================================== */}
      <header className={`sticky top-0 z-30 w-full border-b backdrop-blur-xl ${headerBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand Crest + Editable Startup Sandbox Name + Quick Archetype Pills */}
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <div className="flex items-center gap-2 shrink-0">
              <div
                className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
                  isDaylightUI
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-600'
                    : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                }`}
              >
                <Rocket className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-sm sm:text-base tracking-tight block leading-none">
                  PulseForge OS
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.18em] font-semibold ${mutedText}`}
                >
                  AI Growth &amp; Viral-Loop Lab
                </span>
              </div>
            </div>

            {/* Editable Startup Sandbox Name Input */}
            <input
              type="text"
              aria-label="Editable Startup Sandbox Name"
              value={startupName}
              onChange={(e) => setStartupName(e.target.value)}
              placeholder="Startup Name"
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border w-36 sm:w-44 focus:outline-none ${
                isDaylightUI
                  ? 'bg-slate-100 border-slate-300 text-slate-900 focus:border-emerald-500'
                  : 'bg-[#0C101B] border-slate-700 text-white focus:border-emerald-400'
              }`}
            />

            {/* Quick Archetype Switcher */}
            <div className="hidden xl:flex items-center gap-1.5">
              {STARTUP_ARCHETYPE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyArchetypePreset(preset)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                    isDaylightUI
                      ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-violet-400'
                      : 'bg-[#080B14] border-slate-800 text-slate-300 hover:border-violet-500/60'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSimulateLaunchSpike}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-pink-500 hover:bg-pink-400 text-white shadow-md shadow-pink-500/25 flex items-center gap-1.5 transition cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Simulate Launch Spike</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setBuilderBriefSent(false);
                setIsConnectModalOpen(true);
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/20 flex items-center gap-1.5 transition cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Build With Me / Connect</span>
              <span className="sm:hidden">Connect</span>
            </button>

            <button
              type="button"
              onClick={() => setThemeMode((t) => (t === 'dark' ? 'daylight' : 'dark'))}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition cursor-pointer ${
                isDaylightUI
                  ? 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
                  : 'bg-[#0C101B] border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              {isDaylightUI ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-violet-400" />
                  <span className="hidden md:inline">Obsidian</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden md:inline">Daylight Canvas</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsGuideOpen(true)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1 transition cursor-pointer ${
                isDaylightUI
                  ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                  : 'bg-[#0C101B] border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-sky-400" />
              <span>? Guide</span>
            </button>
          </div>
        </div>

        {/* 4 Core Module Navigation Pills */}
        <div
          className={`border-t ${
            isDaylightUI
              ? 'border-slate-200/80 bg-slate-50/90'
              : 'border-slate-800/80 bg-[#080B14]/90'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center gap-2">
            {[
              { id: 'viral', label: '01. Viral Loop & ARR Sim', icon: TrendingUp },
              { id: 'pricing', label: '02. Pricing Elasticity Lab', icon: DollarSign },
              { id: 'scorecard', label: '03. Founder Scorecard', icon: Award },
              { id: 'gtm', label: '04. GTM Experiments', icon: Target }
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                      : isDaylightUI
                      ? 'text-slate-600 hover:bg-slate-200/70'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN FOUNDER GROWTH WORKSPACE
         ==================================================================== */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 flex-1 flex flex-col gap-5">
        {/* TOP 4 LIVE GROWTH KPI CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* KPI 1: 24-Month Projected ARR */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                24-Month Projected ARR
              </span>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-500">
              {formatArrCompact(growthModel.projectedArr24M)} ARR
            </p>
            <p className="text-xs text-sky-400 font-medium mt-1">
              {growthModel.yoyVelocity}x YoY Velocity
            </p>
          </div>

          {/* KPI 2: Viral Loop K-Factor */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Viral Loop K-Factor
              </span>
              <Sparkles className="w-4 h-4 text-violet-400" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-violet-400">
              K = {kFactor.toFixed(2)} Viral
            </p>
            <p className="text-xs text-emerald-500 font-medium mt-1">
              {growthModel.organicLiftPct}% Organic Referral Lift
            </p>
          </div>

          {/* KPI 3: LTV : CAC Efficiency */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                LTV : CAC Efficiency
              </span>
              <Activity className="w-4 h-4 text-sky-400" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-sky-400">
              {growthModel.ltvCacRatio}x Ratio
            </p>
            <p className={`text-xs font-medium mt-1 ${mutedText}`}>
              {growthModel.paybackMonths} Mo CAC Payback
            </p>
          </div>

          {/* KPI 4: Est. Seed / Series-A Valuation */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Est. Seed / Series-A Valuation
              </span>
              <Award className="w-4 h-4 text-pink-400" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-pink-400">
              {formatArrCompact(growthModel.valuationDollars)} @ 10x ARR
            </p>
            <p className="text-xs text-emerald-500 font-medium mt-1">
              {kFactor >= 1.1 ? 'Top-Decile PLG' : 'Strong Expansion PLG'}
            </p>
          </div>
        </section>

        {/* ==================================================================
            MODULE 1: INTERACTIVE VIRAL LOOP TOPOLOGY & 24-MONTH ARR SIMULATOR
           ================================================================== */}
        {activeTab === 'viral' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left (5 Cols): Viral Loop Topology SVG + 4 Growth Sliders & 3 Presets */}
            <div className={`lg:col-span-5 rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
              <ViralLoopTopologySVG
                kFactor={kFactor}
                launchSpikeActive={launchSpikeCount > 0}
                isDaylightUI={isDaylightUI}
              />

              {/* 3 One-Click Growth Presets */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'ph', label: 'Product Hunt #1 Viral' },
                  { id: 'ent', label: 'Enterprise Sales-Led' },
                  { id: 'boot', label: 'Bootstrapped Profitable' }
                ].map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyGrowthPreset(preset.id)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                      isDaylightUI
                        ? 'bg-slate-100 border-slate-300 text-slate-800 hover:border-emerald-500'
                        : 'bg-[#080B14] border-slate-700 text-slate-200 hover:border-emerald-500/60'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* 4 Interactive Growth Sliders */}
              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Viral Referral Coefficient (K-Factor)</span>
                    <span className="font-mono text-violet-400">K = {kFactor.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={1.8}
                    step={0.02}
                    value={kFactor}
                    onChange={(e) => setKFactor(Number(e.target.value))}
                    className="w-full accent-violet-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Freemium-to-Paid Conversion Rate</span>
                    <span className="font-mono text-sky-400">{conversionPct.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={22}
                    step={0.5}
                    value={conversionPct}
                    onChange={(e) => setConversionPct(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Monthly Net Logo Churn</span>
                    <span className="font-mono text-pink-400">{churnPct.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={8.0}
                    step={0.1}
                    value={churnPct}
                    onChange={(e) => setChurnPct(Number(e.target.value))}
                    className="w-full accent-pink-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Monthly GTM &amp; Creator Ad Spend</span>
                    <span className="font-mono text-emerald-500">${adSpendK}k / mo</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={80}
                    step={2}
                    value={adSpendK}
                    onChange={(e) => setAdSpendK(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Right (7 Cols): 24-Month Organic vs Paid ARR Trajectory Curve */}
            <div className={`lg:col-span-7 rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                    Compounding Revenue &amp; Seat Expansion Model
                  </span>
                  <h2 className="text-base sm:text-lg font-bold mt-0.5">
                    24-Month Organic vs. Paid ARR Trajectory ({startupName || 'Acme AI Studio'})
                  </h2>
                </div>
                {launchSpikeCount > 0 && (
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-pink-500/15 border border-pink-400/40 text-pink-400">
                    ⚡ {launchSpikeCount}x Launch Spike Active
                  </span>
                )}
              </div>

              <ArrTrajectoryChartSVG
                monthlySeries={growthModel.series}
                startupName={startupName}
                isDaylightUI={isDaylightUI}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <p className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    M24 Active Paid Seats
                  </p>
                  <p className="text-lg font-bold text-sky-400 mt-1">
                    {growthModel.activeSeats24M.toLocaleString()}
                  </p>
                </div>
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <p className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    Blended ARPU
                  </p>
                  <p className="text-lg font-bold text-violet-400 mt-1">
                    ${pricingMetrics.blendedArpu} / mo
                  </p>
                </div>
                <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                  <p className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    M24 Monthly Net Revenue
                  </p>
                  <p className="text-lg font-bold text-emerald-500 mt-1">
                    {formatArrCompact(growthModel.monthlyNetRevenue)} / mo
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 2: SAAS PRICING TIER & AI CREDIT ELASTICITY LAB
           ================================================================== */}
        {activeTab === 'pricing' && (
          <section className={`rounded-3xl p-5 border flex flex-col gap-5 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                  Monetization Architecture &amp; Compute Margin Lab
                </span>
                <h2 className="text-base sm:text-lg font-bold mt-0.5">
                  3-Tier SaaS Pricing &amp; AI Credit Elasticity ({startupName || 'Acme AI Studio'})
                </h2>
              </div>

              {/* Annual 20% Discount Toggle */}
              <button
                type="button"
                onClick={() => setAnnualDiscount((d) => !d)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-2 transition cursor-pointer ${
                  annualDiscount
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-500'
                    : `${subPanelBg}`
                }`}
              >
                <Check className={`w-3.5 h-3.5 ${annualDiscount ? 'opacity-100' : 'opacity-30'}`} />
                <span>Annual 20% Discount {annualDiscount ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            {/* 3 Interactive Pricing Tiers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Tier 1: Starter Solo */}
              <div className={`p-4 rounded-2xl border flex flex-col justify-between gap-4 ${subPanelBg}`}>
                <div>
                  <span className="text-[11px] font-bold uppercase text-sky-400">
                    Tier 01 • 55% Mix
                  </span>
                  <h3 className="text-base font-bold mt-0.5">Starter Solo</h3>
                  <p className="text-2xl font-bold font-mono text-sky-400 mt-2">
                    ${pricingMetrics.effStarter}
                    <span className={`text-xs font-normal ${mutedText}`}> / seat / mo</span>
                  </p>
                </div>
                <div>
                  <label className={`block text-[11px] font-semibold mb-1 ${mutedText}`}>
                    Base Monthly Seat Price (${starterPrice})
                  </label>
                  <input
                    type="range"
                    min={9}
                    max={79}
                    step={2}
                    value={starterPrice}
                    onChange={(e) => setStarterPrice(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Tier 2: Pro Growth */}
              <div className={`p-4 rounded-2xl border-2 border-violet-500/70 flex flex-col justify-between gap-4 ${subPanelBg}`}>
                <div>
                  <span className="text-[11px] font-bold uppercase text-violet-400">
                    Tier 02 • 32% Mix
                  </span>
                  <h3 className="text-base font-bold mt-0.5">Pro Growth</h3>
                  <p className="text-2xl font-bold font-mono text-violet-400 mt-2">
                    ${pricingMetrics.effPro}
                    <span className={`text-xs font-normal ${mutedText}`}> / seat / mo</span>
                  </p>
                </div>
                <div>
                  <label className={`block text-[11px] font-semibold mb-1 ${mutedText}`}>
                    Base Monthly Seat Price (${proPrice})
                  </label>
                  <input
                    type="range"
                    min={49}
                    max={249}
                    step={5}
                    value={proPrice}
                    onChange={(e) => setProPrice(Number(e.target.value))}
                    className="w-full accent-violet-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Tier 3: Enterprise Team */}
              <div className={`p-4 rounded-2xl border flex flex-col justify-between gap-4 ${subPanelBg}`}>
                <div>
                  <span className="text-[11px] font-bold uppercase text-emerald-500">
                    Tier 03 • 13% Mix
                  </span>
                  <h3 className="text-base font-bold mt-0.5">Enterprise Team</h3>
                  <p className="text-2xl font-bold font-mono text-emerald-500 mt-2">
                    ${pricingMetrics.effEnterprise}
                    <span className={`text-xs font-normal ${mutedText}`}> / seat / mo</span>
                  </p>
                </div>
                <div>
                  <label className={`block text-[11px] font-semibold mb-1 ${mutedText}`}>
                    Base Monthly Seat Price (${enterprisePrice})
                  </label>
                  <input
                    type="range"
                    min={149}
                    max={990}
                    step={10}
                    value={enterprisePrice}
                    onChange={(e) => setEnterprisePrice(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* AI Token / Compute Gross Margin Slider & Live Unit Economics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className={`lg:col-span-6 p-4 rounded-2xl border ${subPanelBg}`}>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span>AI Token / Compute Gross Margin</span>
                  <span className="font-mono text-emerald-500">{aiMarginPct}% Margin</span>
                </div>
                <input
                  type="range"
                  min={60}
                  max={92}
                  step={1}
                  value={aiMarginPct}
                  onChange={(e) => setAiMarginPct(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-3">
                <div className={`p-4 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    Blended ARPU
                  </span>
                  <p className="text-xl font-bold font-mono text-violet-400 mt-1">
                    ${pricingMetrics.blendedArpu} / mo
                  </p>
                </div>
                <div className={`p-4 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    M24 Monthly Net Revenue
                  </span>
                  <p className="text-xl font-bold font-mono text-emerald-500 mt-1">
                    {formatArrCompact(growthModel.monthlyNetRevenue)} / mo
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 3: SHAREABLE FOUNDER GROWTH SCORECARD & BUILDER CONNECT HUB
           ================================================================== */}
        {activeTab === 'scorecard' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left (7 Cols): 2026 Founder Growth & Valuation Readiness Card */}
            <div className={`lg:col-span-7 rounded-3xl p-5 sm:p-6 border flex flex-col gap-4 ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
                    2026 Founder Growth &amp; Valuation Readiness Card
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold mt-0.5">
                    {startupName || 'Acme AI Studio'} — Growth Scorecard
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleCopyScorecard}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-violet-500 hover:bg-violet-400 text-white shadow-md shadow-violet-500/20 flex items-center gap-1.5 transition cursor-pointer"
                >
                  {copiedScorecard ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Shareable Scorecard Summary</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className={`p-4 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    24-Mo ARR &amp; Velocity
                  </span>
                  <p className="text-xl font-bold text-emerald-500 mt-1">
                    {formatArrCompact(growthModel.projectedArr24M)} ({growthModel.yoyVelocity}x YoY)
                  </p>
                </div>
                <div className={`p-4 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    Viral K-Factor &amp; Organic Lift
                  </span>
                  <p className="text-xl font-bold text-violet-400 mt-1">
                    K = {kFactor.toFixed(2)} • {growthModel.organicLiftPct}% Organic
                  </p>
                </div>
                <div className={`p-4 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    LTV : CAC &amp; Payback
                  </span>
                  <p className="text-xl font-bold text-sky-400 mt-1">
                    {growthModel.ltvCacRatio}x • {growthModel.paybackMonths} Mo Payback
                  </p>
                </div>
                <div className={`p-4 rounded-2xl border ${subPanelBg}`}>
                  <span className={`text-[11px] font-semibold uppercase ${mutedText}`}>
                    Est. Valuation (@ 10x ARR)
                  </span>
                  <p className="text-xl font-bold text-pink-400 mt-1">
                    {formatArrCompact(growthModel.valuationDollars)}
                  </p>
                </div>
              </div>
            </div>

            {/* Right (5 Cols): Request Custom Interactive SaaS / MVP Build */}
            <div className={`lg:col-span-5 rounded-3xl p-5 sm:p-6 border flex flex-col gap-4 ${cardBg}`}>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                  Interactive Product &amp; Growth Engineering
                </span>
                <h3 className="text-base sm:text-lg font-bold mt-0.5">
                  Request Custom Interactive SaaS / MVP Build
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {['Interactive MVP', 'AI Dashboard', 'Landing + Configurator'].map((scope) => (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => {
                      setBuilderScope(scope);
                      setBuilderBriefSent(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      builderScope === scope
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold'
                        : `${subPanelBg} hover:border-emerald-400/50`
                    }`}
                  >
                    {scope}
                  </button>
                ))}
              </div>

              {builderBriefSent ? (
                <div className={`p-4 rounded-2xl border ${subPanelBg}`}>
                  <p className="text-xs font-bold text-emerald-500 mb-1">
                    ✓ Build Brief Ready for {startupName || 'Your Startup'}
                  </p>
                  <p className={`text-xs ${mutedText}`}>
                    Scope: <strong>{builderScope}</strong> • Target ARR:{' '}
                    <strong>{formatArrCompact(growthModel.projectedArr24M)}</strong>. Ready to share
                    on Contra or email.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBuilderSubmit} className="space-y-3 text-xs">
                  <input
                    type="email"
                    required
                    value={builderEmail}
                    onChange={(e) => setBuilderEmail(e.target.value)}
                    placeholder="founder@yourstartup.ai"
                    className={`w-full px-3.5 py-2.5 rounded-xl border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080B14] border-slate-700 text-slate-100'
                    }`}
                  />
                  <textarea
                    rows={2}
                    value={builderNotes}
                    onChange={(e) => setBuilderNotes(e.target.value)}
                    placeholder={`Goals for ${startupName || 'your product'} (e.g. interactive pricing simulator, live telemetry canvas)...`}
                    className={`w-full px-3.5 py-2 rounded-xl border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080B14] border-slate-700 text-slate-100'
                    }`}
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <span>Generate &amp; Send Build Brief</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 4: GTM GROWTH EXPERIMENTS & CHANNEL ATTRIBUTION LEDGER
           ================================================================== */}
        {activeTab === 'gtm' && (
          <section className={`rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  Growth Loops, Distribution &amp; Channel Attribution
                </span>
                <h2 className="text-base sm:text-lg font-bold mt-0.5">
                  GTM Growth Experiments Ledger ({startupName || 'Acme AI Studio'})
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative w-full sm:w-52">
                  <Search
                    className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`}
                  />
                  <input
                    type="text"
                    value={gtmSearch}
                    onChange={(e) => setGtmSearch(e.target.value)}
                    placeholder="Search channel or experiment..."
                    className={`w-full pl-8 pr-3 py-1.5 rounded-xl text-xs border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080B14] border-slate-700 text-slate-100'
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleExportGrowthCsv}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                    isDaylightUI
                      ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                      : 'bg-[#080B14] border-slate-700 text-slate-100 hover:border-emerald-400'
                  }`}
                >
                  <Download className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Export Growth Model (.CSV)</span>
                </button>
              </div>
            </div>

            {/* Status Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Scaling', 'Testing', 'Completed'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setGtmStatusFilter(st)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                    gtmStatusFilter === st
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold'
                      : `${subPanelBg} hover:border-emerald-400/50`
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Experiment Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-800/40">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr
                    className={
                      isDaylightUI
                        ? 'bg-slate-100 text-slate-600 border-b border-slate-200'
                        : 'bg-[#080B14] text-slate-400 border-b border-slate-800'
                    }
                  >
                    <th className="py-2.5 px-3.5 font-semibold">ID</th>
                    <th className="py-2.5 px-3.5 font-semibold">Experiment &amp; Channel</th>
                    <th className="py-2.5 px-3.5 font-semibold">Status</th>
                    <th className="py-2.5 px-3.5 font-semibold text-right">Measured Lift</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/30">
                  {filteredExperiments.map((exp) => (
                    <tr
                      key={exp.id}
                      className={isDaylightUI ? 'hover:bg-slate-50' : 'hover:bg-slate-800/30'}
                    >
                      <td className="py-3 px-3.5 font-mono text-[11px] text-violet-400 whitespace-nowrap">
                        {exp.id}
                      </td>
                      <td className="py-3 px-3.5">
                        <p className="font-bold">{exp.title}</p>
                        <p className={`text-[11px] mt-0.5 ${mutedText}`}>
                          {exp.channel} • {exp.owner}
                        </p>
                      </td>
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold border ${
                            exp.status === 'Scaling'
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                              : exp.status === 'Testing'
                              ? 'bg-violet-500/15 border-violet-400/40 text-violet-400'
                              : 'bg-sky-500/15 border-sky-400/40 text-sky-400'
                          }`}
                        >
                          {exp.status}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 font-mono font-bold text-right whitespace-nowrap text-emerald-500">
                        {exp.liftMetric}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* ====================================================================
          FOUNDER GROWTH PLAYBOOK GUIDE MODAL ('? Guide')
         ==================================================================== */}
      {isGuideOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`relative w-full max-w-xl rounded-3xl p-6 sm:p-7 border ${cardBg}`}>
            <button
              type="button"
              onClick={() => setIsGuideOpen(false)}
              aria-label="Close Growth Guide"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-slate-700/60 flex items-center justify-center hover:bg-slate-800/40 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-500">
              PulseForge OS • Founder Growth Playbook
            </span>
            <h3 className="text-xl font-bold mt-1 mb-4">
              How to Model Viral Loops, Pricing &amp; Valuation
            </h3>

            <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-violet-400 mb-1">01. Viral Loop &amp; ARR Sim</p>
                <p className={mutedText}>
                  Rename your startup sandbox in the header, drag <strong>Viral K-Factor</strong>,
                  conversion, churn, and GTM spend sliders, or click{' '}
                  <strong>Simulate Launch Spike</strong> to inspect 24-month compounding ARR.
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-emerald-500 mb-1">02. Pricing Elasticity Lab</p>
                <p className={mutedText}>
                  Adjust Starter, Pro, and Enterprise seat pricing, toggle the 20% annual discount,
                  and tune AI token gross margin to see blended ARPU and net revenue shift live.
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-sky-400 mb-1">
                  03. Founder Scorecard &amp; 04. GTM Experiments
                </p>
                <p className={mutedText}>
                  Copy your shareable growth scorecard summary for X, LinkedIn, or Contra, submit a
                  custom build brief, and export your 24-month growth model as <code>.CSV</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          BUILD WITH ME / CONNECT MODAL
         ==================================================================== */}
      {isConnectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`relative w-full max-w-lg rounded-3xl p-6 sm:p-7 border ${cardBg}`}>
            <button
              type="button"
              onClick={() => setIsConnectModalOpen(false)}
              aria-label="Close Connect Modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-slate-700/60 flex items-center justify-center hover:bg-slate-800/40 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-500">
              PulseForge Studio • Collaboration Desk
            </span>
            <h3 className="text-xl font-bold mt-1 mb-1">
              Build an Interactive Product for {startupName || 'Your Startup'}
            </h3>
            <p className={`text-xs mb-4 ${mutedText}`}>
              Interactive PLG sandboxes, AI telemetry canvases, and custom pricing calculators
            </p>

            {builderBriefSent ? (
              <div className={`p-5 rounded-2xl border text-center ${subPanelBg}`}>
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-500 flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-base mb-1">Project Brief Prepared</h4>
                <p className={`text-xs leading-relaxed mb-4 ${mutedText}`}>
                  Your <strong>{builderScope}</strong> brief for{' '}
                  <strong>{startupName || 'Acme AI Studio'}</strong> has been logged.
                </p>
                <button
                  type="button"
                  onClick={() => setIsConnectModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBuilderSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className={`block font-semibold mb-1 ${mutedText}`}>
                    Project Scope
                  </label>
                  <select
                    value={builderScope}
                    onChange={(e) => setBuilderScope(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080B14] border-slate-700 text-slate-100'
                    }`}
                  >
                    <option>Interactive MVP</option>
                    <option>AI Dashboard</option>
                    <option>Landing + Configurator</option>
                  </select>
                </div>

                <div>
                  <label className={`block font-semibold mb-1 ${mutedText}`}>Your Email</label>
                  <input
                    type="email"
                    required
                    value={builderEmail}
                    onChange={(e) => setBuilderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080B14] border-slate-700 text-slate-100'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block font-semibold mb-1 ${mutedText}`}>
                    Launch Timeline &amp; Notes
                  </label>
                  <textarea
                    rows={2}
                    value={builderNotes}
                    onChange={(e) => setBuilderNotes(e.target.value)}
                    placeholder="Share your target launch window or key interactive features..."
                    className={`w-full px-3.5 py-2.5 rounded-xl border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#080B14] border-slate-700 text-slate-100'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl font-bold text-xs sm:text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Rocket className="w-4 h-4" />
                  <span>Send Collaboration Brief</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}