// Shared UI building blocks for RABA 7 × Agent KAI.
const { useState, useEffect, useRef } = React;

const SKIN = { 1: "#F1C7A5", 2: "#D9A37E", 3: "#B07850" };
const HAIR = "#1F1A17";

// Stylized, generated avatar (no photos): gradient tile, shoulders, face and a hair style.
function Avatar({ id, size = 36, ring = false }) {
  const p = PEOPLE[id];
  const gid = `av-${id}-${size}`;
  const hair = {
    short: <path d="M13 17c0-6 5-9.5 11-9.5S35 11 35 17c-2-2.5-5-3.5-11-3.5S15 14.5 13 17z" fill={HAIR} />,
    wavy: <path d="M12.5 18c-.5-7 5-10.5 11.5-10.5S36 11 35.5 18c-1.2-1.6-2-3.6-4-3.6-1.4 0-2 1.4-3.6 1.4s-2.4-1.6-4-1.6-2.4 1.6-4 1.6-2.3-1.4-3.7-1.4c-2 0-2.5 2-3.7 3.6z" fill={HAIR} />,
    long: <path d="M12 30V18c0-6.5 5.2-10.5 12-10.5S36 11.5 36 18v12c-1.6-.6-2.6-2-2.6-4v-8c-2.5-2.4-5.5-3.4-9.4-3.4s-6.9 1-9.4 3.4v8c0 2-1 3.4-2.6 4z" fill={HAIR} />,
    bun: <g fill={HAIR}><circle cx="24" cy="6.5" r="4" /><path d="M13 18c0-6 5-10 11-10s11 4 11 10c-2.4-2.6-6-3.8-11-3.8S15.4 15.4 13 18z" /></g>,
  }[p.hair];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={`shrink-0 rounded-[30%] ${ring ? "ring-2 ring-white shadow-card" : ""}`} role="img" aria-label={p.name}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.bg[0]} /><stop offset="1" stopColor={p.bg[1]} />
        </linearGradient>
      </defs>
      <rect width="48" height="48" fill={`url(#${gid})`} />
      {p.hair === "long" && <path d="M12 30V20h24v10c0 3-2 5-4 6H16c-2-1-4-3-4-6z" fill={HAIR} />}
      <path d="M8 48c1-8 7.5-12 16-12s15 4 16 12z" fill="#FFFFFF" opacity=".9" />
      <rect x="20.5" y="27" width="7" height="8" rx="3" fill={SKIN[p.skin]} />
      <ellipse cx="24" cy="20" rx="9.5" ry="10.5" fill={SKIN[p.skin]} />
      {hair}
    </svg>
  );
}

const AvatarStack = ({ ids, size = 28 }) => (
  <div className="flex -space-x-2">
    {ids.map((id) => <Avatar key={id} id={id} size={size} ring />)}
  </div>
);

function Person({ id, size = 36, sub }) {
  const p = PEOPLE[id];
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <Avatar id={id} size={size} />
      <div className="min-w-0 leading-tight">
        <div className="font-semibold truncate">{p.name}</div>
        <div className="text-[11.5px] text-slate2 truncate">{sub || `${p.role} · ${p.city}`}</div>
      </div>
    </div>
  );
}

const Card = ({ className = "", children, ...rest }) => (
  <div className={`glass rounded-squircle shadow-card ${className}`} {...rest}>{children}</div>
);

const TONES = {
  slate: "bg-ink/[.06] text-slate2",
  orange: "bg-tangerine-tint text-tangerine-hover ring-1 ring-tangerine/25",
  purple: "bg-fusion/10 text-fusion",
  green: "bg-ok/10 text-emerald-700",
  red: "bg-risk/10 text-red-600",
  ink: "bg-ink text-white",
  blue: "bg-gemini/10 text-gemini",
};
const Pill = ({ tone = "slate", className = "", children }) => (
  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${TONES[tone]} ${className}`}>{children}</span>
);

const Label = ({ children, className = "" }) => (
  <div className={`text-[11px] font-semibold uppercase tracking-[.04em] text-silver ${className}`}>{children}</div>
);

function Btn({ kind = "primary", className = "", children, ...rest }) {
  const k = {
    primary: "bg-tangerine text-white shadow-btn hover:bg-tangerine-hover",
    metal: "bg-metallic text-white shadow-btn hover:shadow-glow hover:-translate-y-0.5",
    ghost: "glass-hi border border-ink/10 text-ink hover:border-tangerine hover:text-tangerine",
    dark: "bg-ink text-white hover:bg-slate2",
    ok: "bg-ok text-white shadow-[0_10px_24px_-10px_rgba(16,185,129,.8)]",
  }[kind];
  return (
    <button className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none ${k} ${className}`} {...rest}>
      {children}
    </button>
  );
}

function Segmented({ options, value, onChange, size = "md" }) {
  const pad = size === "sm" ? "px-3 py-1 text-[12px]" : "px-4 py-1.5 text-[13px]";
  return (
    <div className="inline-flex max-w-full overflow-x-auto no-scrollbar rounded-full bg-ink/[.05] p-1 shadow-[inset_0_1px_2px_rgba(17,24,39,.06)]">
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)}
          className={`rounded-full font-semibold transition-all duration-200 whitespace-nowrap ${pad} ${value === o.value ? "bg-white text-ink shadow-[0_4px_14px_-4px_rgba(17,24,39,.2)]" : "text-slate2 hover:text-ink"}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function useCountUp(target, ms = 800) {
  const [val, setVal] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now(), a = from.current;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / ms);
      setVal(Math.round(a + (target - a) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick); else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return val;
}

function Ring({ value, size = 96, stroke = 9, color }) {
  const v = useCountUp(value);
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const tone = color || (v >= 80 ? "#F26522" : v >= 50 ? "#FB923C" : "#9CA3AF");
  return (
    <div className="relative grid place-items-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(17,24,39,.07)" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={tone} strokeWidth={stroke} fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} style={{ transition: "stroke .4s" }} />
      </svg>
      <span className="font-extrabold tracking-tight" style={{ fontSize: size * 0.24 }}>{v}%</span>
    </div>
  );
}

const Bar = ({ pct, className = "bg-metallic" }) => (
  <div className="h-1.5 rounded-full bg-ink/[.07] overflow-hidden">
    <div className={`h-full rounded-full transition-all duration-700 ${className}`} style={{ width: `${pct}%` }} />
  </div>
);

// Title block used at the top of every step.
const StepHead = ({ eyebrow, title, sub, right }) => (
  <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
    <div>
      <Label className="text-tangerine">{eyebrow}</Label>
      <h1 className="text-[28px] font-bold tracking-[-0.02em] leading-tight mt-1">{title}</h1>
      {sub && <p className="text-slate2 mt-1 max-w-2xl">{sub}</p>}
    </div>
    {right}
  </div>
);

const ideaById = (id) => IDEAS.find((i) => i.id === id);

Object.assign(window, { Avatar, AvatarStack, Person, Card, Pill, Label, Btn, Segmented, useCountUp, Ring, Bar, StepHead, ideaById });
