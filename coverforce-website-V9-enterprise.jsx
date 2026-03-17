import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════════════════════════════
// COVERFORCE — WEBSITE PROTOTYPE v9 (ENTERPRISE-FIRST, AI-POWERED)
// Design direction: Enterprise infrastructure company with AI intelligence layer
// Positioning: "The platform top wholesalers and carriers build on — powered by AI."
// Anti-pattern: NEVER sound like a comparative rater (Semsee, Tarmika).
// Palette: Deep indigo + electric teal + warm ivory
// Type: Playfair Display + Source Sans 3
// Nav: Scroll-aware (transparent→frosted). Login + Request Demo.
// Hero: Enterprise identity + AI overlay viz.
// Delta from V8: Complete homepage restructure per positioning analysis v2.
// New sections: "See it in action" walkthrough, audience segmentation cards,
//   impact-focused AI section, "Not a Rater" differentiation.
// All subpages unchanged from V7/V8.
// ═══════════════════════════════════════════════════════════════

const C = {
  dark: "#080620", navy: "#121040", purple: "#4F3EE3", purpleHover: "#6354F0",
  teal: "#00D4AA", tealDark: "#00B892", tealSoft: "#E8FBF5",
  bg: "#FAFBFE", card: "#FFFFFF", cardAlt: "#F5F6FA",
  border: "#E4E7EE", borderLight: "#EDEEF4",
  text: "#1A1D2B", mid: "#5A5E73", light: "#9298AD", xlight: "#C4C8D8",
  purpleSoft: "#EFEEFF", warn: "#FFF8E8", warnText: "#B8860B",
  ivory: "#F8F7F4",
  heroGrad: "linear-gradient(140deg, #080620 0%, #1A1460 40%, #2A1E90 70%, #1A1460 100%)",
  sectionGrad: "linear-gradient(180deg, #F5F3FF 0%, #FAFBFE 100%)",
};

// ─── SVG Logo for CoverForce ───
const CFLogo = ({ size = 22, light }) => (
  <svg height={size} viewBox="0 0 180 28" fill="none">
    <rect x="0" y="2" width="24" height="24" rx="5" fill="#4F3EE3"/>
    <path d="M12 8l6 6-6 6-6-6z" fill="rgba(255,255,255,0.85)"/>
    <text x="30" y="21" fontFamily="Playfair Display, Georgia, serif" fontWeight="800" fontSize="19">
      <tspan fill={light ? "rgba(255,255,255,0.9)" : "#4F3EE3"}>Cover</tspan><tspan fill={light ? "#fff" : "#1A1D2B"}>Force</tspan>
    </text>
  </svg>
);

// ─── Grid pattern for hero backgrounds ───
const GridPattern = ({ opacity = 0.04 }) => (
  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" opacity={opacity}/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)"/>
  </svg>
);

// ─── Animated gradient orb ───
const Orb = ({ color, size, top, left, delay = 0 }) => (
  <div style={{
    position: "absolute", width: size, height: size, borderRadius: "50%",
    background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
    top, left, filter: "blur(60px)", pointerEvents: "none",
    animation: `orbFloat 8s ease-in-out ${delay}s infinite alternate`,
  }}/>
);

// ─── Logo data — pure inline, zero external deps ───

const TextLogo = ({ name, color, bold, fontSize: fs = 13 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", height: 40, padding: "0 14px" }}>
    <span style={{ fontSize: fs, fontWeight: bold ? 800 : 700, color: color || "#5A6080", fontFamily: bold ? "'Playfair Display', Georgia, serif" : "'Source Sans 3', sans-serif", letterSpacing: bold ? -0.3 : 0.8, textTransform: bold ? "none" : "uppercase", whiteSpace: "nowrap", userSelect: "none" }}>{name}</span>
  </div>
);

const wholesalerLogos = [
  { name: "AmWins", color: "#1B3A5C", bold: true, fontSize: 16 },
  { name: "JENCAP", color: "#2B4C7E", fontSize: 11 },
  { name: "RT Specialty", color: "#C8102E", bold: true, fontSize: 14 },
  { name: "VOLDICO", color: "#1A1A2E", fontSize: 11 },
  { name: "First Connect", color: "#00629B", bold: true, fontSize: 13 },
  { name: "BROOKS", color: "#2C3E50", fontSize: 11 },
  { name: "Agentero", color: "#6C5CE7", bold: true, fontSize: 14 },
];

const carrierLogos = [
  { name: "AMTRUST", color: "#003DA5", fontSize: 11 },
  { name: "Travelers", color: "#E31937", bold: true, fontSize: 15 },
  { name: "Liberty Mutual", color: "#003366", bold: true, fontSize: 13 },
  { name: "CHUBB", color: "#1A1A1A", fontSize: 12 },
  { name: "CNA", color: "#C8102E", fontSize: 14, bold: true },
  { name: "Nationwide", color: "#00457C", bold: true, fontSize: 14 },
  { name: "EMPLOYERS", color: "#004B87", fontSize: 10 },
  { name: "Markel", color: "#003366", bold: true, fontSize: 15 },
  { name: "HISCOX", color: "#E30066", fontSize: 12 },
  { name: "GAIG", color: "#1A3668", fontSize: 12, bold: true },
];

const investorData = [
  { name: "Insight Partners", color: "#E8563F", abbr: "IP" },
  { name: "Nyca Partners", color: "#1A5276", abbr: "NP" },
  { name: "QED Investors", color: "#2E86C1", abbr: "QED" },
];



// ─── Professional headshot placeholder ───
const Headshot = ({ name, size = 100 }) => {
  const colors = { C: ["#4F3EE3", "#7B6FDE"], K: ["#00D4AA", "#00B892"], B: ["#2A1E90", "#4F3EE3"] };
  const [c1, c2] = colors[name[0]] || ["#4F3EE3", "#7B6FDE"];
  return (
    <div style={{
      width: size, height: size, borderRadius: size / 2,
      background: `linear-gradient(135deg, ${c1}, ${c2})`,
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
      boxShadow: `0 4px 20px ${c1}30`,
    }}>
      {/* Silhouette shape */}
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="14" r="8" fill="rgba(255,255,255,0.3)"/>
        <ellipse cx="20" cy="36" rx="14" ry="10" fill="rgba(255,255,255,0.2)"/>
      </svg>
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "30%",
        background: "linear-gradient(transparent, rgba(0,0,0,0.15))",
      }}/>
    </div>
  );
};

// ─── Investor logo with brand color ───
const InvestorLogo = ({ name, color, abbr }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 12, padding: "14px 22px",
    background: `${color}0A`, borderRadius: 12, border: `1px solid ${color}18`,
  }}>
    <div style={{ width: 36, height: 36, borderRadius: 8, background: color, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 2px 8px ${color}40` }}>
      <span style={{ color: "#fff", fontSize: 11, fontWeight: 800, fontFamily: "'Source Sans 3', sans-serif", letterSpacing: 0.5 }}>{abbr || name[0]}</span>
    </div>
    <span style={{ fontSize: 14, fontWeight: 700, color: C.dark, fontFamily: "'Source Sans 3', sans-serif" }}>{name}</span>
  </div>
);

// ─── SOC2 / Trust badges as proper icons ───
const TrustBadge = ({ icon, label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{
      width: 28, height: 28, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center",
      background: C.tealSoft, border: `1px solid ${C.teal}25`,
    }}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        {icon === "shield" && <><path d="M7 1L2 3.5V6.5C2 9.5 4 12 7 13C10 12 12 9.5 12 6.5V3.5L7 1Z" stroke={C.teal} strokeWidth="1.2" fill={`${C.teal}15`}/><path d="M5 7L6.5 8.5L9 5.5" stroke={C.teal} strokeWidth="1.2" strokeLinecap="round"/></>}
        {icon === "check" && <><circle cx="7" cy="7" r="5.5" stroke={C.teal} strokeWidth="1.2" fill={`${C.teal}15`}/><path d="M4.5 7L6 8.5L9.5 5" stroke={C.teal} strokeWidth="1.2" strokeLinecap="round"/></>}
        {icon === "uptime" && <><rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke={C.teal} strokeWidth="1.2" fill={`${C.teal}15`}/><polyline points="3,8 5,6 7,7.5 9,5 11,7" fill="none" stroke={C.teal} strokeWidth="1" strokeLinecap="round"/></>}
      </svg>
    </div>
    <span style={{ fontSize: 12, fontWeight: 600, color: C.mid }}>{label}</span>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// ANIMATIONS & GLOBAL STYLES
// ═══════════════════════════════════════════════════════════════

const globalCSS = `
  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes orbFloat { 0% { transform: translate(0, 0) scale(1); } 100% { transform: translate(30px, -20px) scale(1.1); } }
  @keyframes logoScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
  @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
  @keyframes grain { 0%,100% { transform: translate(0,0); } 10% { transform: translate(-5%,-5%); } 30% { transform: translate(3%,-8%); } 50% { transform: translate(-2%,5%); } 70% { transform: translate(7%,2%); } 90% { transform: translate(-3%,8%); } }
  .fade-up { animation: fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both; }
  .fade-up-d1 { animation: fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both; }
  .fade-up-d2 { animation: fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s both; }
  .fade-up-d3 { animation: fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.3s both; }
  .fade-up-d4 { animation: fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.4s both; }
  .slide-down { animation: slideDown 0.25s ease-out both; }
  .hover-lift { transition: transform 0.25s cubic-bezier(0.16,1,0.3,1), box-shadow 0.25s ease; }
  .hover-lift:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.08); }
  .hover-glow:hover { box-shadow: 0 0 0 3px ${C.teal}25, 0 8px 30px rgba(0,0,0,0.06); }
  .hover-teal:hover { color: ${C.teal} !important; }
  .btn-press { transition: transform 0.1s; }
  .btn-press:active { transform: scale(0.97); }
  * { box-sizing: border-box; }
  @keyframes pulse-line {
    0%, 100% { opacity: 0.3; transform: scaleY(1); }
    50% { opacity: 0.8; transform: scaleY(1.3); }
  }
  ::selection { background: ${C.teal}30; color: ${C.dark}; }
`;

// ═══════════════════════════════════════════════════════════════
// PRIMITIVES
// ═══════════════════════════════════════════════════════════════

const Chip = ({ children, color = C.teal, bg, style: s }) => (
  <span style={{ display: "inline-block", fontSize: 10, fontWeight: 700, letterSpacing: 1.8, textTransform: "uppercase", color, background: bg || `${color}14`, padding: "6px 16px", borderRadius: 100, border: `1px solid ${color}20`, ...s }}>{children}</span>
);

const Btn = ({ children, primary, ghost, large, onClick, style: s }) => (
  <button onClick={onClick} className="hover-lift btn-press" style={{
    display: "inline-flex", alignItems: "center", gap: 8, padding: large ? "16px 36px" : "12px 28px",
    borderRadius: 10, fontSize: large ? 15 : 14, fontWeight: 600, fontFamily: "'Source Sans 3', sans-serif", cursor: "pointer",
    background: primary ? `linear-gradient(135deg, ${C.purple}, #3A2CC0)` : ghost ? "transparent" : C.card,
    color: primary ? "#fff" : ghost ? "rgba(255,255,255,0.7)" : C.dark,
    border: primary ? "none" : ghost ? `1px solid rgba(255,255,255,0.15)` : `1.5px solid ${C.border}`,
    boxShadow: primary ? `0 4px 16px ${C.purple}40` : "none",
    transition: "all 0.25s", ...s,
  }}>{children}</button>
);

const Section = ({ children, dark, gradient, hero, style: s, id }) => (
  <section id={id} style={{
    padding: hero ? "88px 0 80px" : "80px 0", position: "relative", overflow: "hidden",
    background: dark ? C.cardAlt : gradient ? C.sectionGrad : hero ? C.heroGrad : C.bg, ...s,
  }}>
    {hero && <GridPattern />}
    {hero && <Orb color={C.teal} size={400} top="-100px" left="-100px" />}
    {hero && <Orb color={C.purple} size={350} top="50%" left="70%" delay={3} />}
    {/* Film grain for hero */}
    {hero && <div style={{ position: "absolute", inset: 0, opacity: 0.03, background: "url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC44IiBudW1PY3RhdmVzPSI0IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI24pIi8+PC9zdmc+)", pointerEvents: "none", animation: "grain 0.5s steps(6) infinite" }}/>}
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>{children}</div>
  </section>
);

const SL = ({ children }) => <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2.5, color: C.light, marginBottom: 14, fontFamily: "'Source Sans 3', sans-serif" }}>{children}</div>;
const H1 = ({ children, light, center }) => <h1 style={{ fontSize: 52, fontWeight: 800, color: light ? "#fff" : C.dark, lineHeight: 1.1, letterSpacing: -1.5, margin: 0, textAlign: center ? "center" : "left", fontFamily: "'Playfair Display', Georgia, serif" }}>{children}</h1>;
const H2 = ({ children, light, center }) => <h2 style={{ fontSize: 36, fontWeight: 700, color: light ? "#fff" : C.dark, lineHeight: 1.2, letterSpacing: -0.8, margin: 0, textAlign: center ? "center" : "left", fontFamily: "'Playfair Display', Georgia, serif" }}>{children}</h2>;
const H3 = ({ children }) => <h3 style={{ fontSize: 18, fontWeight: 700, color: C.dark, lineHeight: 1.3, margin: 0, fontFamily: "'Source Sans 3', sans-serif" }}>{children}</h3>;
const P = ({ children, center, light, large }) => <p style={{ fontSize: large ? 18 : 15, color: light ? "rgba(200,205,230,0.85)" : C.mid, lineHeight: 1.8, margin: "14px 0 0", maxWidth: center ? 580 : undefined, textAlign: center ? "center" : "left", marginLeft: center ? "auto" : undefined, marginRight: center ? "auto" : undefined, fontFamily: "'Source Sans 3', sans-serif" }}>{children}</p>;

const Grid = ({ children, cols = 3, gap = 24, style: s }) => <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap, ...s }}>{children}</div>;

const Card = ({ children, accent, hover, style: s, onClick }) => (
  <div className={hover ? "hover-lift hover-glow" : ""} onClick={onClick} style={{
    background: C.card, borderRadius: 14, padding: 28,
    border: accent ? `2px solid ${C.teal}` : `1px solid ${C.border}`,
    boxShadow: "0 1px 3px rgba(0,0,0,0.04)", transition: "all 0.25s", ...s,
  }}>{children}</div>
);

const TrustBar = () => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, padding: "24px 0" }}>
    <TrustBadge icon="shield" label="SOC 2 Type II Certified" />
    <TrustBadge icon="check" label="Carrier-Approved Integrations" />
    <TrustBadge icon="uptime" label="99.99% Uptime SLA" />
  </div>
);

const Stat = ({ value, label, delay }) => (
  <div className={`fade-up-d${delay || 1}`} style={{ textAlign: "center" }}>
    <div style={{ fontSize: 52, fontWeight: 900, color: C.dark, letterSpacing: -2.5, fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: 13, color: C.light, marginTop: 10, fontWeight: 500, fontFamily: "'Source Sans 3', sans-serif" }}>{label}</div>
  </div>
);

const LogoRow = ({ items, label, muted }) => (
  <div style={{ textAlign: "center" }}>
    {label && <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 2, color: muted ? "rgba(255,255,255,0.3)" : C.light, fontWeight: 700, marginBottom: 20, fontFamily: "'Source Sans 3', sans-serif" }}>{label}</div>}
    <div style={{ display: "flex", gap: 4, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
      {items.map(l => (
        <div key={l.name} style={{ opacity: muted ? 0.4 : 0.55, transition: "opacity 0.3s" }}
          onMouseEnter={e => e.currentTarget.style.opacity = muted ? "0.7" : "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = muted ? "0.4" : "0.55"}>
          <TextLogo name={l.name} color={muted ? "#fff" : l.color} bold={l.bold} fontSize={l.fontSize} />
        </div>
      ))}
    </div>
  </div>
);

const FeatureCard = ({ title, desc, metric, ai }) => (
  <Card hover accent={ai}>
    {ai && <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.teal, marginBottom: 12, boxShadow: `0 0 8px ${C.teal}60` }}/>}
    <H3>{title}</H3>
    <p style={{ fontSize: 14, color: C.mid, lineHeight: 1.75, margin: "10px 0 0", fontFamily: "'Source Sans 3', sans-serif" }}>{desc}</p>
    {metric && <div style={{ marginTop: 14, fontSize: 11, fontWeight: 700, color: C.teal, background: C.tealSoft, padding: "5px 12px", borderRadius: 6, display: "inline-block", border: `1px solid ${C.teal}20` }}>{metric}</div>}
  </Card>
);

const ProofCard = ({ carrier, headline, body }) => (
  <Card hover>
    <div style={{ fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2, color: C.purple, marginBottom: 10 }}>{carrier}</div>
    <div style={{ fontSize: 18, fontWeight: 700, color: C.dark, marginBottom: 8, fontFamily: "'Playfair Display', Georgia, serif" }}>{headline}</div>
    <p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: 0, fontFamily: "'Source Sans 3', sans-serif" }}>{body}</p>
  </Card>
);

const Testimonial = ({ quote, name, title: t, company }) => (
  <div style={{ background: `linear-gradient(135deg, ${C.tealSoft}, #F0FDF9)`, borderRadius: 16, padding: 36, textAlign: "center", border: `1px solid ${C.teal}18`, position: "relative" }}>
    <svg width="32" height="24" viewBox="0 0 32 24" fill={`${C.teal}20`} style={{ position: "absolute", top: 20, left: 28 }}>
      <path d="M0 24V14.4C0 4.8 5.6 0 14 0l1.4 4.8C10.2 6 7.6 9.6 7.6 14H14v10H0zm18 0V14.4C18 4.8 23.6 0 32 0l-1.4 4.8C25.8 6 25.6 9.6 25.6 14H32v10H18z"/>
    </svg>
    <div style={{ fontSize: 19, fontWeight: 500, fontStyle: "italic", color: C.dark, lineHeight: 1.7, fontFamily: "'Playfair Display', Georgia, serif", maxWidth: 560, margin: "0 auto" }}>"{quote}"</div>
    <div style={{ marginTop: 20, fontSize: 13, color: C.mid, fontFamily: "'Source Sans 3', sans-serif" }}>
      <span style={{ fontWeight: 700, color: C.dark }}>{name}</span>, {t}, {company}
    </div>
  </div>
);

// ─── Elongated side-by-side layout (Stripe/Plaid style) ───
const PlaceholderFrame = ({ label, icon, color = C.purple, aspect = "4/3" }) => (
  <div style={{
    aspectRatio: aspect, borderRadius: 16, position: "relative", overflow: "hidden",
    background: `linear-gradient(135deg, ${color}08 0%, ${color}15 100%)`,
    border: `1.5px dashed ${color}25`,
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12,
  }}>
    <div style={{
      width: 56, height: 56, borderRadius: 14, background: `${color}12`,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
      border: `1px solid ${color}18`,
    }}>{icon}</div>
    <span style={{ fontSize: 12, fontWeight: 600, color: `${color}80`, fontFamily: "'Source Sans 3', sans-serif", letterSpacing: 0.3 }}>{label}</span>
    {/* Corner accents */}
    <svg style={{ position: "absolute", top: 12, left: 12 }} width="20" height="20" viewBox="0 0 20 20"><path d="M0 8V0h8" fill="none" stroke={`${color}30`} strokeWidth="1.5"/></svg>
    <svg style={{ position: "absolute", bottom: 12, right: 12 }} width="20" height="20" viewBox="0 0 20 20"><path d="M20 12v8h-8" fill="none" stroke={`${color}30`} strokeWidth="1.5"/></svg>
  </div>
);

const SplitRow = ({ tag, title, desc, bullets, cta, ctaAction, image, reverse, dark }) => (
  <div style={{
    display: "flex", flexDirection: reverse ? "row-reverse" : "row",
    gap: 64, alignItems: "center", padding: "56px 0",
    borderBottom: dark ? "1px solid rgba(255,255,255,0.06)" : `1px solid ${C.borderLight}`,
  }}>
    <div style={{ flex: 1 }}>
      {tag && <Chip color={dark ? C.teal : C.purple} bg={dark ? "rgba(0,212,170,0.1)" : C.purpleSoft} style={{ marginBottom: 16 }}>{tag}</Chip>}
      <h3 style={{ fontSize: 28, fontWeight: 700, color: dark ? "#fff" : C.dark, lineHeight: 1.25, margin: 0, fontFamily: "'Playfair Display', Georgia, serif", letterSpacing: -0.5 }}>{title}</h3>
      <p style={{ fontSize: 16, color: dark ? "rgba(200,205,230,0.75)" : C.mid, lineHeight: 1.8, margin: "16px 0 0", fontFamily: "'Source Sans 3', sans-serif" }}>{desc}</p>
      {bullets && (
        <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
          {bullets.map(b => (
            <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.teal, marginTop: 7, flexShrink: 0, boxShadow: `0 0 6px ${C.teal}50` }}/>
              <span style={{ fontSize: 14, color: dark ? "rgba(200,205,230,0.65)" : C.mid, fontFamily: "'Source Sans 3', sans-serif", lineHeight: 1.6 }}>{b}</span>
            </div>
          ))}
        </div>
      )}
      {cta && (
        <div style={{ marginTop: 28 }}>
          <button onClick={ctaAction} className="hover-lift btn-press" style={{
            display: "inline-flex", alignItems: "center", gap: 6, padding: "10px 0",
            fontSize: 15, fontWeight: 600, color: C.purple, background: "none", border: "none",
            cursor: "pointer", fontFamily: "'Source Sans 3', sans-serif", transition: "gap 0.2s",
          }}>{cta} <span style={{ fontSize: 18 }}>→</span></button>
        </div>
      )}
    </div>
    <div style={{ flex: 1 }}>{image}</div>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// PRODUCT UIs (unchanged structurally, refined visually)
// ═══════════════════════════════════════════════════════════════

const QuoteTableUI = () => (
  <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.08)" }}>
    <div style={{ background: C.dark, padding: "12px 20px", display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ display: "flex", gap: 6 }}>{["#FF5F56","#FFBD2E","#27C93F"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }}/>)}</div>
      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontWeight: 500, fontFamily: "'Source Sans 3', sans-serif" }}>CoverForce — Quote Comparison</span>
      <div style={{ flex: 1 }}/>
      <span style={{ fontSize: 11, color: C.teal, fontWeight: 600 }}>Export PDF ↓</span>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "140px 1fr 1fr 1fr", fontSize: 13, fontFamily: "'Source Sans 3', sans-serif" }}>
      <div style={{ padding: 14, background: C.cardAlt, fontWeight: 700, color: C.mid }}/>
      {["AmTrust WC", "Travelers WC", "CNA WC"].map(c => (
        <div key={c} style={{ padding: 14, background: C.cardAlt, fontWeight: 700, color: C.dark, textAlign: "center", borderLeft: `1px solid ${C.border}` }}>{c}</div>
      ))}
      {[
        { l: "Annual Premium", v: ["$4,280", "$5,120", "$4,890"] },
        { l: "Deductible", v: ["$1,000", "$2,500", "$1,000"] },
        { l: "Per Occurrence", v: ["$1M", "$1M", "$2M"] },
        { l: "Aggregate", v: ["$2M", "$2M", "$4M"] },
        { l: "Status", v: ["Bindable ✓", "Bindable ✓", "Referred"] },
      ].map((r, i) => (
        <div key={r.l} style={{ display: "contents" }}>
          <div style={{ padding: "10px 14px", fontWeight: 600, color: C.mid, borderTop: `1px solid ${C.border}`, background: i % 2 ? C.cardAlt : "#fff" }}>{r.l}</div>
          {r.v.map((v, j) => (
            <div key={j} style={{ padding: "10px 14px", textAlign: "center", borderTop: `1px solid ${C.border}`, borderLeft: `1px solid ${C.border}`, background: i % 2 ? C.cardAlt : "#fff", color: v.includes("Bindable") ? C.tealDark : v === "Referred" ? C.warnText : C.dark, fontWeight: v.includes("Bindable") || v === "Referred" || i === 0 ? 700 : 400, fontSize: i === 0 ? 16 : 13 }}>{v}</div>
          ))}
        </div>
      ))}
    </div>
    <div style={{ padding: "14px 20px", display: "flex", gap: 10, justifyContent: "flex-end", background: C.cardAlt, borderTop: `1px solid ${C.border}` }}>
      <Btn primary style={{ padding: "8px 20px", fontSize: 12 }}>Bind AmTrust — $4,280</Btn>
      <Btn style={{ padding: "8px 20px", fontSize: 12 }}>Share Proposal</Btn>
    </div>
  </div>
);

const DashboardUI = () => (
  <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.08)" }}>
    <div style={{ background: C.dark, padding: "12px 20px", display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ display: "flex", gap: 6 }}>{["#FF5F56","#FFBD2E","#27C93F"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }}/>)}</div>
      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>CoverForce — Distribution Dashboard</span>
      <div style={{ flex: 1 }}/>
      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 4, padding: "2px 8px" }}>Last 30 days ▾</span>
    </div>
    <div style={{ padding: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
        {[
          { l: "Applications", v: "1,847", d: "+23%" },
          { l: "Quote Rate", v: "67.2%", d: "+2.1%" },
          { l: "Bind Rate", v: "12.4%", d: "+0.8%" },
          { l: "Bound Premium", v: "$842K", d: "+31%" },
        ].map(s => (
          <div key={s.l} style={{ background: C.cardAlt, borderRadius: 10, padding: 14 }}>
            <div style={{ fontSize: 10, color: C.light, textTransform: "uppercase", letterSpacing: 1, fontFamily: "'Source Sans 3', sans-serif" }}>{s.l}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.dark, marginTop: 4, fontFamily: "'Playfair Display', Georgia, serif" }}>{s.v}</div>
            <div style={{ fontSize: 11, color: C.teal, fontWeight: 700, marginTop: 2 }}>{s.d}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ flex: 2, height: 100, background: `linear-gradient(180deg, ${C.tealSoft} 0%, ${C.cardAlt} 100%)`, borderRadius: 10, display: "flex", alignItems: "flex-end", justifyContent: "space-around", padding: "0 16px 12px" }}>
          {[40,65,52,78,44,88,71,55,92,63].map((h, i) => (
            <div key={i} style={{ width: "8%", height: `${h}%`, background: `linear-gradient(180deg, ${C.purple} 0%, ${C.teal} 100%)`, borderRadius: "4px 4px 0 0", opacity: 0.85 }}/>
          ))}
        </div>
        <div style={{ flex: 1, height: 100, background: C.cardAlt, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: `conic-gradient(${C.purple} 0% 35%, ${C.teal} 35% 60%, ${C.xlight} 60% 100%)` }}/>
          <div style={{ position: "absolute", fontSize: 8, color: C.light, bottom: 8, left: 0, right: 0, textAlign: "center" }}>WC 35% · BOP 25% · GL 40%</div>
        </div>
      </div>
    </div>
  </div>
);

const CodeUI = () => (
  <div style={{ background: "#0D0B22", borderRadius: 14, overflow: "hidden", fontFamily: "'JetBrains Mono', monospace", boxShadow: "0 8px 40px rgba(0,0,0,0.2)" }}>
    <div style={{ display: "flex", gap: 6, padding: "10px 16px", background: "#09071A", alignItems: "center" }}>
      {["#FF5F56","#FFBD2E","#27C93F"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }}/>)}
      <span style={{ fontSize: 11, color: "#4A4670", marginLeft: 10 }}>POST /v1/quote</span>
    </div>
    <div style={{ padding: "16px 20px", fontSize: 13, lineHeight: 2.1 }}>
      <div style={{ color: "#7B6FDE" }}>{"{"}</div>
      {[
        ['"carrier_ids"', ': ["amtrust", "travelers", "cna"]'],
        ['"policy_type"', ': "WC"'],
        ['"application_id"', ': "APP-7f3a9b..."'],
        ['"include_appetite"', ": true"],
      ].map(([k, v]) => (
        <div key={k} style={{ paddingLeft: 20 }}>
          <span style={{ color: C.teal }}>{k}</span>
          <span style={{ color: "#8890AA" }}>{v}{v.endsWith("true") ? "" : ","}</span>
        </div>
      ))}
      <div style={{ color: "#7B6FDE" }}>{"}"}</div>
    </div>
    <div style={{ padding: "10px 16px", background: "#09071A", fontSize: 11, color: "#4A4670", display: "flex", gap: 16 }}>
      <span>→ <span style={{ color: C.teal }}>200 OK</span></span>
      <span>3 quotes returned</span>
      <span>1.2s response</span>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// NAVIGATION (with all mega dropdowns from prior version)
// ═══════════════════════════════════════════════════════════════

const SimpleDropdown = ({ items, visible, onNavigate }) => {
  if (!visible) return null;
  return (
    <div className="slide-down" style={{ position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)", paddingTop: 8, zIndex: 100 }}>
      <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, boxShadow: "0 20px 60px rgba(0,0,0,0.12)", padding: 8, minWidth: 240 }}>
        {items.map(it => (
          <button key={it.id || it.label} onClick={() => it.id && onNavigate(it.id)} style={{
            display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "12px 16px", borderRadius: 10, border: "none",
            background: "transparent", textAlign: "left", cursor: it.id ? "pointer" : "default", fontFamily: "'Source Sans 3', sans-serif", transition: "background 0.15s",
          }} onMouseEnter={e => it.id && (e.currentTarget.style.background = C.cardAlt)} onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
            {it.icon && <span style={{ fontSize: 16, width: 32, height: 32, borderRadius: 8, background: C.purpleSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{it.icon}</span>}
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.dark }}>{it.label}</div>
              {it.desc && <div style={{ fontSize: 11, color: C.light, marginTop: 2 }}>{it.desc}</div>}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

const AIMegaDropdown = ({ visible, onNavigate }) => {
  if (!visible) return null;
  const col1 = [
    { name: "AI Doc Reader", desc: "Extract data from documents", id: "ai" },
    { name: "AI Underwriter Co-Pilot", desc: "Auto-answer UW questions", id: "ai" },
    { name: "AI Inbox", desc: "Email → application pipeline", id: "ai" },
    { name: "AI CodeMatch", desc: "NAICS-to-carrier classification", id: "ai" },
  ];
  const col2 = [
    { name: "AI Appetite Engine", desc: "Real-time carrier appetite", id: "ai" },
    { name: "AI SmartForm", desc: "Unified UW question sets", id: "ai" },
    { name: "AI Market Reach", desc: "Route to non-API carriers", id: "ai" },
    { name: "AI Connect", desc: "Accelerated integrations", id: "ai" },
    { name: "AI Assistant", desc: "Conversational agent support", id: "ai" },
  ];
  const col3 = [
    { name: "AI Predict", desc: "Quote probability prediction", id: "ai", soon: true },
    { name: "AI Optimize", desc: "Submission improvement", id: "ai", soon: true },
    { name: "AI Benchmark", desc: "Market rate comparison", id: "ai", soon: true },
  ];
  const AIItem = ({ item }) => (
    <button onClick={() => onNavigate(item.id)} style={{
      display: "flex", gap: 8, alignItems: "flex-start", padding: "7px 10px", borderRadius: 8, border: "none",
      background: "transparent", textAlign: "left", cursor: "pointer", fontFamily: "'Source Sans 3', sans-serif", width: "100%", transition: "background 0.15s",
    }} onMouseEnter={e => e.currentTarget.style.background = C.cardAlt} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: item.soon ? C.warnText : C.teal, flexShrink: 0, marginTop: 6, boxShadow: item.soon ? "none" : `0 0 6px ${C.teal}50` }} />
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{item.name}</div>
        <div style={{ fontSize: 11, color: C.light, marginTop: 1 }}>{item.desc}</div>
      </div>
    </button>
  );
  return (
    <div className="slide-down" style={{ position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)", paddingTop: 8, zIndex: 100 }}>
      <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, boxShadow: "0 20px 60px rgba(0,0,0,0.12)", padding: 24, width: 680 }}>
        <button onClick={() => onNavigate("ai")} style={{
          display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "12px 14px", borderRadius: 10, border: "none",
          background: C.purpleSoft, cursor: "pointer", fontFamily: "'Source Sans 3', sans-serif", marginBottom: 20, transition: "background 0.15s",
        }} onMouseEnter={e => e.currentTarget.style.background = "#E4E0FF"} onMouseLeave={e => e.currentTarget.style.background = C.purpleSoft}>
          <span style={{ fontSize: 18, width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${C.purple}, #3A2CC0)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>✦</span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.purple }}>CoverForce AI Overview</div>
            <div style={{ fontSize: 12, color: C.mid }}>9 production capabilities · 3 on the horizon</div>
          </div>
          <span style={{ marginLeft: "auto", fontSize: 14, color: C.purple }}>→</span>
        </button>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.teal, marginBottom: 8, padding: "0 10px" }}>Submission Intelligence</div>
            {col1.map(item => <AIItem key={item.name} item={item} />)}
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.teal, marginBottom: 8, padding: "0 10px" }}>Distribution Intelligence</div>
            {col2.map(item => <AIItem key={item.name} item={item} />)}
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.warnText, marginBottom: 8, padding: "0 10px" }}>On the Horizon</div>
            {col3.map(item => <AIItem key={item.name} item={item} />)}
            <div style={{ padding: "8px 10px", marginTop: 8, background: C.warn, borderRadius: 8, fontSize: 11, color: C.warnText, fontWeight: 500, border: `1px solid ${C.warnText}20` }}>
              Built on 140,000+ proprietary carrier interactions
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductsMegaDropdown = ({ visible, onNavigate }) => {
  if (!visible) return null;
  const SubItem = ({ label, desc }) => (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "5px 0" }}>
      <span style={{ color: C.light, fontSize: 12, marginTop: 1, flexShrink: 0 }}>→</span>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{label}</div>
        {desc && <div style={{ fontSize: 11, color: C.light, marginTop: 1 }}>{desc}</div>}
      </div>
    </div>
  );
  const ColHeader = ({ icon, label, id }) => (
    <button onClick={() => onNavigate(id)} style={{
      display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 0",
      marginBottom: 6, border: "none", borderBottom: `2px solid ${C.teal}`,
      background: "transparent", cursor: "pointer", fontFamily: "'Source Sans 3', sans-serif",
    }}>
      <span style={{ fontSize: 16, width: 30, height: 30, borderRadius: 8, background: C.purpleSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</span>
      <span style={{ fontSize: 14, fontWeight: 700, color: C.dark }}>{label}</span>
      <span style={{ marginLeft: "auto", fontSize: 12, color: C.purple, fontWeight: 600 }}>→</span>
    </button>
  );
  return (
    <div className="slide-down" style={{ position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)", paddingTop: 8, zIndex: 100 }}>
      <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, boxShadow: "0 20px 60px rgba(0,0,0,0.12)", padding: 24, width: 720 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
          <div>
            <ColHeader icon="⚡" label="Quote & Bind" id="qb" />
            <SubItem label="Multi-Carrier Quoting" desc="Submit to 40+ carriers" />
            <SubItem label="Quote Comparison" desc="Side-by-side carrier quotes" />
            <SubItem label="One-Click Bind" desc="Bind and pay instantly" />
            <SubItem label="Policy Documents" desc="Auto-generated docs" />
            <SubItem label="Digital Storefronts" desc="White-label quoting" />
          </div>
          <div>
            <ColHeader icon="📊" label="Distribution Mgmt" id="dm" />
            <SubItem label="Broker Code Management" desc="Delegation and oversight" />
            <SubItem label="Performance Reporting" desc="Analytics and dashboards" />
            <SubItem label="Commission Tracking" desc="Payment calculations" />
            <SubItem label="Network Oversight" desc="Multi-agency admin" />
          </div>
          <div>
            <ColHeader icon="🔗" label="Integrations" id="int" />
            <SubItem label="Carrier Map" desc="40+ carriers, LOBs, appetite" />
            <SubItem label="AMS Connections" desc="EPIC, AMS360, Nexsure, SFDC" />
            <SubItem label="Premium Finance" desc="IPFS integration" />
            <SubItem label="AI Inbox" desc="Email → submission pipeline" />
          </div>
        </div>
        <div style={{ marginTop: 20, paddingTop: 16, borderTop: `1px solid ${C.borderLight}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 16 }}>
            {[{ label: "For Wholesalers", id: "sol_w" }, { label: "For Brokers", id: "sol_b" }, { label: "For Carriers", id: "sol_c" }].map(s => (
              <button key={s.id} onClick={() => onNavigate(s.id)} style={{ fontSize: 12, fontWeight: 600, color: C.purple, background: "none", border: "none", cursor: "pointer", fontFamily: "'Source Sans 3', sans-serif" }}>{s.label} →</button>
            ))}
          </div>
          <button onClick={() => onNavigate("carrier_index")} style={{ fontSize: 12, fontWeight: 700, color: C.teal, background: C.tealSoft, border: `1px solid ${C.teal}20`, cursor: "pointer", fontFamily: "'Source Sans 3', sans-serif", padding: "6px 14px", borderRadius: 6 }}>2026 Carrier API Index →</button>
        </div>
      </div>
    </div>
  );
};

const Navbar = ({ onNavigate, page }) => {
  const [open, setOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const darkPages = ["home", "api", "ai", "carrier_index", "appetite_guide"];
  const isDark = darkPages.includes(page);
  const companyItems = [
    { id: "about", icon: "🏢", label: "About", desc: "Our story, team, and investors" },
    { id: null, icon: "📝", label: "Blog & News", desc: "Product updates and insights" },
    { id: null, icon: "💼", label: "Careers", desc: "Join the CoverForce team" },
    { id: null, icon: "📧", label: "Contact", desc: "Get in touch" },
  ];
  const navBtnStyle = (isOpen) => ({
    padding: "8px 16px", borderRadius: 8, border: "none",
    background: isOpen
      ? (isDark ? "rgba(255,255,255,0.08)" : C.cardAlt)
      : "transparent",
    fontSize: 14, fontWeight: 500,
    color: isOpen
      ? (isDark ? "#fff" : C.dark)
      : (isDark ? "rgba(255,255,255,0.6)" : C.mid),
    cursor: "pointer", fontFamily: "'Source Sans 3', sans-serif", transition: "all 0.2s",
  });
  return (
    <nav style={{
      position: isDark ? (scrolled ? "fixed" : "absolute") : "sticky",
      top: 0, left: 0, right: 0, zIndex: 50,
      background: isDark
        ? (scrolled ? "rgba(8,6,32,0.92)" : "transparent")
        : "rgba(255,255,255,0.92)",
      backdropFilter: (isDark && scrolled) || !isDark ? "blur(16px)" : "none",
      WebkitBackdropFilter: (isDark && scrolled) || !isDark ? "blur(16px)" : "none",
      borderBottom: isDark
        ? (scrolled ? "1px solid rgba(255,255,255,0.06)" : "none")
        : `1px solid ${C.border}`,
      transition: "background 0.4s ease, border-bottom 0.4s ease, backdrop-filter 0.4s ease",
    }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", display: "flex", alignItems: "center", padding: "0 40px", height: 64 }}>
        <button onClick={() => onNavigate("home")} style={{ border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit" }}>
          <CFLogo light={isDark} />
        </button>
        <div style={{ flex: 1, display: "flex", gap: 4, justifyContent: "center" }}>
          <div style={{ position: "relative" }} onMouseEnter={() => setOpen("products")} onMouseLeave={() => setOpen(null)}>
            <button style={navBtnStyle(open === "products")}>Products ▾</button>
            <ProductsMegaDropdown visible={open === "products"} onNavigate={(id) => { onNavigate(id); setOpen(null); }} />
          </div>
          <div style={{ position: "relative" }} onMouseEnter={() => setOpen("ai")} onMouseLeave={() => setOpen(null)}>
            <button style={navBtnStyle(open === "ai")}>CoverForce AI ▾</button>
            <AIMegaDropdown visible={open === "ai"} onNavigate={(id) => { onNavigate(id); setOpen(null); }} />
          </div>
          <button onClick={() => onNavigate("api")} style={navBtnStyle(false)}>API</button>
          <div style={{ position: "relative" }} onMouseEnter={() => setOpen("company")} onMouseLeave={() => setOpen(null)}>
            <button style={navBtnStyle(open === "company")}>Company ▾</button>
            <SimpleDropdown items={companyItems} visible={open === "company"} onNavigate={(id) => { onNavigate(id); setOpen(null); }} />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button style={{ padding: "8px 20px", fontSize: 13, fontWeight: 500, color: isDark ? "rgba(255,255,255,0.7)" : C.mid, background: "none", border: "none", cursor: "pointer", fontFamily: "'Source Sans 3', sans-serif", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = isDark ? "#fff" : C.dark} onMouseLeave={e => e.target.style.color = isDark ? "rgba(255,255,255,0.7)" : C.mid}>Log in</button>
          <Btn primary style={{ padding: "10px 24px", fontSize: 13 }}>Request Demo</Btn>
        </div>
      </div>
    </nav>
  );
};

// ─── Footer ───
const Footer = ({ onNavigate }) => (
  <footer style={{ background: C.dark, padding: "64px 0 36px", position: "relative", overflow: "hidden" }}>
    <GridPattern opacity={0.03} />
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
        <div>
          <CFLogo light size={20} />
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, margin: "16px 0 0", fontFamily: "'Source Sans 3', sans-serif" }}>AI-powered infrastructure for commercial insurance distribution.</p>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 12, fontFamily: "'Source Sans 3', sans-serif" }}>485 Madison Ave, Suite 1702<br/>New York, NY 10022</p>
        </div>
        {[
          { t: "Products", l: [["Quote & Bind","qb"],["Distribution Mgmt","dm"],["Integrations","int"],["CoverForce AI","ai"],["API","api"]] },
          { t: "Solutions", l: [["For Wholesalers","sol_w"],["For Brokers","sol_b"],["For Carriers","sol_c"],["2026 Carrier API Index","carrier_index"],["Appetite Guide","appetite_guide"]] },
          { t: "Company", l: [["About","about"],["Blog & News",null],["Careers",null],["Contact",null],["Security",null]] },
        ].map(col => (
          <div key={col.t}>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.teal, textTransform: "uppercase", letterSpacing: 2, marginBottom: 18, fontFamily: "'Source Sans 3', sans-serif" }}>{col.t}</div>
            {col.l.map(([label, id]) => (
              <div key={label} onClick={() => id && onNavigate(id)} style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 11, cursor: id ? "pointer" : "default", transition: "color 0.2s", fontFamily: "'Source Sans 3', sans-serif" }}
                onMouseEnter={e => id && (e.target.style.color = "#fff")} onMouseLeave={e => id && (e.target.style.color = "rgba(255,255,255,0.4)")}
              >{label}</div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", fontFamily: "'Source Sans 3', sans-serif" }}>© 2026 CoverForce, Inc.  |  Privacy  |  Terms  |  Security</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {["SOC 2 TYPE II", "CB INSIGHTS 50"].map(b => (
            <div key={b} style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.3)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 5, padding: "4px 10px", letterSpacing: 0.5 }}>{b}</div>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

// ═══════════════════════════════════════════════════════════════
// PAGES
// ═══════════════════════════════════════════════════════════════


// ─── Animated Carrier Network Visualization with AI Prediction Overlays ───
const CarrierNetworkViz = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const W = 700, H = 600;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.scale(dpr, dpr);

    const cx = W / 2, cy = H / 2;
    // Prediction scores: simulated AI confidence for each carrier
    const predictionScores = [94, 87, 72, 41, 88, 96, 63, 78, 91, 55, 33, 22, 68, 19];
    const carriers = [
      { name: "Travelers", angle: 0 },
      { name: "Chubb", angle: 0.45 },
      { name: "Liberty", angle: 0.9 },
      { name: "CNA", angle: 1.35 },
      { name: "Nationwide", angle: 1.8 },
      { name: "AmTrust", angle: 2.25 },
      { name: "Markel", angle: 2.7 },
      { name: "GAIG", angle: 3.15 },
      { name: "Employers", angle: 3.6 },
      { name: "Hiscox", angle: 4.05 },
      { name: "Coalition", angle: 4.5 },
      { name: "Guard", angle: 4.95 },
      { name: "Pie", angle: 5.4 },
      { name: "biBERK", angle: 5.85 },
    ].map((c, i) => ({
      ...c,
      r: 195 + (i % 3) * 28,
      x: cx + (195 + (i % 3) * 28) * Math.cos(c.angle),
      y: cy + (195 + (i % 3) * 28) * Math.sin(c.angle),
      status: i < 9 ? "in" : i < 11 ? "maybe" : "out",
      pulsePhase: Math.random() * Math.PI * 2,
      particleOffset: Math.random(),
      score: predictionScores[i],
      // Scores oscillate slightly for liveliness
      scoreBase: predictionScores[i],
    }));

    let frame = 0;
    let animId;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const t = frame * 0.014;

      // ── Scanning ring (AI analyzing) ──
      const scanAngle = t * 0.6;
      const scanGrad = ctx.createConicGradient(scanAngle, cx, cy);
      scanGrad.addColorStop(0, "rgba(0,212,170,0.12)");
      scanGrad.addColorStop(0.15, "rgba(0,212,170,0)");
      scanGrad.addColorStop(1, "rgba(0,212,170,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, 260, 0, Math.PI * 2);
      ctx.arc(cx, cy, 160, 0, Math.PI * 2, true);
      ctx.fillStyle = scanGrad;
      ctx.fill();

      // ── Outer confidence ring (segmented by carrier) ──
      carriers.forEach((c, i) => {
        if (c.status !== "in") return;
        const segArc = 0.35;
        const ringR = 268;
        const angleBase = c.angle + t * 0.03;
        const alpha = 0.15 + (c.score / 100) * 0.35;
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, angleBase - segArc / 2, angleBase + segArc / 2);
        ctx.strokeStyle = c.score > 75 ? `rgba(0,212,170,${alpha})` : c.score > 50 ? `rgba(184,134,11,${alpha})` : `rgba(255,100,100,${alpha})`;
        ctx.lineWidth = 3;
        ctx.stroke();
      });

      // Central node glow
      const glowR = 30 + Math.sin(t * 1.5) * 4;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR + 35);
      grad.addColorStop(0, "rgba(79,62,227,0.7)");
      grad.addColorStop(0.4, "rgba(79,62,227,0.2)");
      grad.addColorStop(1, "rgba(79,62,227,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 70, cy - 70, 140, 140);

      // Central node
      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fillStyle = "#4F3EE3";
      ctx.fill();
      // AI sparkle icon instead of diamond
      ctx.save();
      ctx.translate(cx, cy);
      const sparkleScale = 1 + Math.sin(t * 3) * 0.08;
      ctx.scale(sparkleScale, sparkleScale);
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      // 4-pointed star
      ctx.beginPath();
      ctx.moveTo(0, -9); ctx.lineTo(2.5, -2.5); ctx.lineTo(9, 0);
      ctx.lineTo(2.5, 2.5); ctx.lineTo(0, 9); ctx.lineTo(-2.5, 2.5);
      ctx.lineTo(-9, 0); ctx.lineTo(-2.5, -2.5); ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Connection lines + carrier nodes
      carriers.forEach((c, i) => {
        const wobble = Math.sin(t + c.pulsePhase) * 3;
        const nx = cx + (c.r + wobble) * Math.cos(c.angle + t * 0.03);
        const ny = cy + (c.r + wobble) * Math.sin(c.angle + t * 0.03);

        // Connection line — width reflects confidence
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        const lineAlpha = c.status === "in" ? 0.18 + (c.score / 100) * 0.15 : c.status === "maybe" ? 0.1 : 0.04;
        ctx.strokeStyle = c.status === "in"
          ? (c.score > 75 ? `rgba(0,212,170,${lineAlpha})` : `rgba(184,134,11,${lineAlpha})`)
          : c.status === "maybe" ? `rgba(184,134,11,${lineAlpha})` : `rgba(255,255,255,${lineAlpha})`;
        ctx.lineWidth = c.status === "in" ? 1 + (c.score / 100) * 1.5 : 1;
        ctx.stroke();

        // Traveling particle along line (bi-directional for AI data flow)
        if (c.status === "in") {
          // Outbound particle (submission)
          const pT1 = ((t * 0.4 + c.particleOffset) % 1);
          const px1 = cx + (nx - cx) * pT1;
          const py1 = cy + (ny - cy) * pT1;
          const pGrad1 = ctx.createRadialGradient(px1, py1, 0, px1, py1, 5);
          pGrad1.addColorStop(0, "rgba(79,62,227,0.8)");
          pGrad1.addColorStop(1, "rgba(79,62,227,0)");
          ctx.fillStyle = pGrad1;
          ctx.fillRect(px1 - 5, py1 - 5, 10, 10);

          // Inbound particle (prediction result) — travels carrier→center
          const pT2 = ((t * 0.35 + c.particleOffset + 0.5) % 1);
          const px2 = nx + (cx - nx) * pT2;
          const py2 = ny + (cy - ny) * pT2;
          const pGrad2 = ctx.createRadialGradient(px2, py2, 0, px2, py2, 4);
          pGrad2.addColorStop(0, "rgba(0,212,170,0.7)");
          pGrad2.addColorStop(1, "rgba(0,212,170,0)");
          ctx.fillStyle = pGrad2;
          ctx.fillRect(px2 - 4, py2 - 4, 8, 8);
        }

        // Carrier node
        const nodeR = c.status === "in" ? 8 : 6;
        const pulse = c.status === "in" ? Math.sin(t * 2 + c.pulsePhase) * 2 : 0;

        // Node glow
        if (c.status === "in") {
          const nGrad = ctx.createRadialGradient(nx, ny, 0, nx, ny, nodeR + 8 + pulse);
          nGrad.addColorStop(0, c.score > 75 ? "rgba(0,212,170,0.3)" : "rgba(184,134,11,0.25)");
          nGrad.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = nGrad;
          ctx.beginPath();
          ctx.arc(nx, ny, nodeR + 8 + pulse, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(nx, ny, nodeR, 0, Math.PI * 2);
        ctx.fillStyle = c.status === "in"
          ? (c.score > 75 ? "#00D4AA" : c.score > 50 ? "#B8860B" : "#FF7B7B")
          : c.status === "maybe" ? "#B8860B" : "rgba(255,255,255,0.15)";
        ctx.fill();

        // ── AI Prediction score badge ──
        if (c.status === "in") {
          // Fluctuating score for liveliness
          const liveScore = Math.round(c.scoreBase + Math.sin(t * 0.7 + c.pulsePhase) * 2);
          const scoreText = liveScore + "%";
          const scoreColor = liveScore > 75 ? "rgba(0,212,170,0.85)" : liveScore > 50 ? "rgba(184,134,11,0.75)" : "rgba(255,123,123,0.75)";

          // Score pill background
          const pillW = 30, pillH = 14;
          const pillX = nx - pillW / 2;
          const pillY = ny - nodeR - 18;
          ctx.fillStyle = "rgba(8,6,32,0.7)";
          ctx.beginPath();
          ctx.roundRect(pillX, pillY, pillW, pillH, 4);
          ctx.fill();
          ctx.strokeStyle = scoreColor;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.roundRect(pillX, pillY, pillW, pillH, 4);
          ctx.stroke();

          // Score text
          ctx.font = "bold 9px 'Source Sans 3', sans-serif";
          ctx.fillStyle = scoreColor;
          ctx.textAlign = "center";
          ctx.fillText(scoreText, nx, pillY + 10.5);

          // Confidence arc ring around node
          const confArc = (liveScore / 100) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(nx, ny, nodeR + 3, -Math.PI / 2, -Math.PI / 2 + confArc);
          ctx.strokeStyle = scoreColor;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Carrier name
        ctx.font = "10px 'Source Sans 3', sans-serif";
        ctx.fillStyle = c.status === "in" ? "rgba(0,212,170,0.7)" : c.status === "maybe" ? "rgba(184,134,11,0.5)" : "rgba(255,255,255,0.2)";
        ctx.textAlign = "center";
        ctx.fillText(c.name, nx, ny + nodeR + 14);
      });

      // Central label — now "AI" branded
      ctx.font = "bold 9px 'Source Sans 3', sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.textAlign = "center";
      ctx.fillText("COVERFORCE AI", cx, cy + 40);

      // "ANALYZING" indicator — pulses below center
      const analyzeAlpha = 0.25 + Math.sin(t * 2) * 0.15;
      ctx.font = "600 8px 'Source Sans 3', sans-serif";
      ctx.fillStyle = `rgba(0,212,170,${analyzeAlpha})`;
      ctx.fillText("● PREDICTING", cx, cy + 52);

      // Outer ring (subtle)
      ctx.beginPath();
      ctx.arc(cx, cy, 265, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.03)";
      ctx.lineWidth = 1;
      ctx.stroke();

      frame++;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={canvasRef} style={{ display: "block", margin: "0 auto", opacity: 0.9 }} />;
};

const HomePage = ({ onNavigate }) => (
  <>
    {/* ═══ HERO: Enterprise identity, AI-powered ═══ */}
    <section style={{
      position: "relative", overflow: "hidden",
      background: C.heroGrad,
    }}>
      <GridPattern />
      <Orb color={C.purple} size={300} top="20%" left="65%" delay={3} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.03, background: "url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC44IiBudW1PY3RhdmVzPSI0IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI24pIi8+PC9zdmc+)", pointerEvents: "none", animation: "grain 0.5s steps(6) infinite" }}/>

      {/* Carrier network animation with AI prediction overlays */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "85vh", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.35, pointerEvents: "none" }}>
        <CarrierNetworkViz />
      </div>

      {/* Above the fold: Enterprise statement */}
      <div style={{ position: "relative", zIndex: 2, minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingBottom: "12vh" }}>
        <div style={{ textAlign: "center", maxWidth: 960, padding: "0 40px" }}>
          <div className="fade-up" style={{ marginBottom: 28 }}>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 3.5, textTransform: "uppercase", color: C.teal, fontFamily: "'Source Sans 3', sans-serif" }}>Enterprise Distribution Infrastructure</span>
          </div>
          <div className="fade-up-d1">
            <h1 style={{ fontSize: 58, fontWeight: 800, color: "#fff", lineHeight: 1.08, letterSpacing: -2, margin: 0, fontFamily: "'Playfair Display', Georgia, serif" }}>
              The platform top wholesalers and<br/>carriers build on — powered by AI
            </h1>
          </div>
          <div className="fade-up-d2" style={{ marginTop: 28, maxWidth: 660, marginLeft: "auto", marginRight: "auto" }}>
            <p style={{ fontSize: 17, color: "rgba(200,205,230,0.75)", lineHeight: 1.8, margin: 0, fontFamily: "'Source Sans 3', sans-serif" }}>Quote, bind, and manage 40+ carriers from a single platform. AI reads your documents, matches appetite, and auto-fills submissions — so every risk reaches the right market.</p>
          </div>
          <div className="fade-up-d3" style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 36 }}>
            <Btn primary large>Request Demo</Btn>
            <Btn ghost large onClick={() => onNavigate("ai")}>See CoverForce AI →</Btn>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="fade-up-d4" style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.25)", fontFamily: "'Source Sans 3', sans-serif" }}>Scroll to explore</span>
          <div style={{ width: 1, height: 28, background: "linear-gradient(180deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 100%)", animation: "pulse-line 2s ease-in-out infinite" }} />
        </div>
      </div>

      {/* Trust chips — enterprise signals first */}
      <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 700, margin: "0 auto", padding: "0 40px 64px" }}>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
          {["4 of Top 10 US wholesalers", "40+ carrier & MGA integrations", "9 production AI capabilities", "SOC 2 Type II certified"].map(s => (
            <span key={s} style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: "'Source Sans 3', sans-serif" }}>✓ {s}</span>
          ))}
        </div>
      </div>
    </section>

    {/* ═══ LOGOS + STATS ═══ */}
    <Section style={{ background: C.card, padding: "56px 0" }}>
      <LogoRow items={wholesalerLogos} label="Trusted by leading wholesalers and networks" />
      <div style={{ display: "flex", gap: 56, justifyContent: "center", margin: "52px 0" }}>
        <Stat value="$500M+" label="Gross quoted premium" delay={1} />
        <Stat value="15,000+" label="Agencies on platform" delay={2} />
        <Stat value="140K+" label="AI-labeled carrier interactions" delay={3} />
        <Stat value="40+" label="Carrier & MGA integrations" delay={4} />
      </div>
      <div style={{ textAlign: "center", padding: "32px 0 0", borderTop: `1px solid ${C.border}` }}>
        <P center>The only independent, carrier-sanctioned infrastructure platform for commercial insurance distribution — with AI that gets smarter with every transaction.</P>
        <div style={{ marginTop: 28 }}><LogoRow items={carrierLogos} /></div>
      </div>
    </Section>

    {/* ═══ NEW: "SEE IT IN ACTION" — Product walkthrough ═══ */}
    <Section style={{ background: C.cardAlt, padding: "64px 0" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <SL>See It In Action</SL>
        <H2 center>From submission to bind — one intelligent workflow</H2>
        <P center>Not a rater. Not a portal. An end-to-end platform with AI embedded at every step.</P>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0, position: "relative" }}>
        {/* Connecting line */}
        <div style={{ position: "absolute", top: 38, left: "10%", right: "10%", height: 2, background: `linear-gradient(90deg, ${C.purple}30, ${C.teal}30)`, zIndex: 0 }} />
        {[
          { step: "01", icon: "📄", label: "Upload Documents", desc: "ACORDs, loss runs, proposals — AI reads them in seconds", color: C.purple },
          { step: "02", icon: "✦", label: "AI Extracts & Fills", desc: "95%+ accuracy. Application pre-filled across all carriers", color: C.purple },
          { step: "03", icon: "🎯", label: "Appetite Matched", desc: "AI identifies which carriers will actually quote this risk", color: C.teal },
          { step: "04", icon: "⚡", label: "Quotes Returned", desc: "Bindable quotes from 40+ carriers. Side-by-side comparison.", color: C.teal },
          { step: "05", icon: "✓", label: "Bind & Pay", desc: "One-click bind. Premium finance. Instant policy documents.", color: C.teal },
        ].map((s, i) => (
          <div key={s.step} className={`fade-up-d${Math.min(i + 1, 4)}`} style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
            <div style={{
              width: 76, height: 76, borderRadius: 20, margin: "0 auto 16px",
              background: `linear-gradient(135deg, ${s.color}12, ${s.color}06)`,
              border: `1.5px solid ${s.color}20`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28,
              boxShadow: `0 4px 16px ${s.color}10`,
            }}>
              {s.icon}
            </div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: s.color, textTransform: "uppercase", marginBottom: 6, fontFamily: "'Source Sans 3', sans-serif" }}>Step {s.step}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.dark, marginBottom: 6, fontFamily: "'Source Sans 3', sans-serif" }}>{s.label}</div>
            <div style={{ fontSize: 12, color: C.mid, lineHeight: 1.6, padding: "0 8px", fontFamily: "'Source Sans 3', sans-serif" }}>{s.desc}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <Btn primary onClick={() => onNavigate("qb")}>Explore the Full Workflow →</Btn>
      </div>
    </Section>

    {/* ═══ NEW: AUDIENCE SEGMENTATION — "Is this for me?" ═══ */}
    <Section style={{ background: C.card, padding: "64px 0" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <SL>Built For Your Role</SL>
        <H2 center>Enterprise infrastructure for every layer of distribution</H2>
      </div>
      <Grid cols={3} gap={20}>
        {[
          {
            segment: "Wholesalers & Networks",
            headline: "Scale distribution without scaling headcount",
            desc: "AI-powered submission intake, broker code delegation, E&S compliance, and distribution analytics — the operational layer your network needs.",
            metric: "2× quoting volume without adding staff",
            cta: "See CoverForce for Wholesalers",
            id: "sol_w",
            color: C.purple,
            icon: "🏢",
          },
          {
            segment: "Brokers & Large Agencies",
            headline: "One workflow for every producer, every carrier, every office",
            desc: "Standardize your commercial lines operation with one platform across the firm. AI raises the floor for every producer. Centralized visibility shows you what's being quoted and where it's being placed.",
            metric: "60%+ reduction in quoting time per producer",
            cta: "See CoverForce for Your Brokerage",
            id: "sol_b",
            color: C.teal,
            icon: "👤",
          },
          {
            segment: "Carriers & MGAs",
            headline: "Reach 15,000+ agencies through one integration",
            desc: "Go live in 30 days. Carrier-controlled appetite rules, AI-validated submissions, and real-time analytics on your distribution network.",
            metric: "30-day contract to production",
            cta: "Partner with CoverForce",
            id: "sol_c",
            color: "#E8563F",
            icon: "🛡️",
          },
        ].map(s => (
          <Card key={s.segment} hover style={{ cursor: "pointer", padding: 32, display: "flex", flexDirection: "column" }} onClick={() => onNavigate(s.id)}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.color}10`, border: `1px solid ${s.color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{s.icon}</div>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: s.color, fontFamily: "'Source Sans 3', sans-serif" }}>{s.segment}</div>
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: C.dark, lineHeight: 1.25, margin: 0, fontFamily: "'Playfair Display', Georgia, serif" }}>{s.headline}</h3>
            <p style={{ fontSize: 14, color: C.mid, lineHeight: 1.7, margin: "12px 0 0", fontFamily: "'Source Sans 3', sans-serif", flex: 1 }}>{s.desc}</p>
            <div style={{ marginTop: 16, padding: "8px 14px", background: `${s.color}08`, borderRadius: 8, border: `1px solid ${s.color}12`, display: "inline-flex", alignSelf: "flex-start" }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: s.color, fontFamily: "'Source Sans 3', sans-serif" }}>{s.metric}</span>
            </div>
            <div style={{ marginTop: 16 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.purple, fontFamily: "'Source Sans 3', sans-serif" }}>{s.cta} →</span>
            </div>
          </Card>
        ))}
      </Grid>
    </Section>

    {/* ═══ PRODUCTS — Three modules ═══ */}
    <Section style={{ background: C.card, padding: "32px 0 0", borderTop: `1px solid ${C.border}` }}>
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <SL>Platform Modules</SL>
        <H2 center>Three integrated systems. One platform.</H2>
        <P center>Quote & Bind, Integrations, and Distribution Management — purpose-built for enterprise scale.</P>
      </div>

      <SplitRow
        tag="Quote & Bind"
        title="Operationalize distribution end-to-end"
        desc="Replace dozens of carrier portals with a single application-to-bind workflow. Submit to 40+ carriers simultaneously, compare quotes side-by-side, and bind with one click. Not indicative rates — carrier-sanctioned, bindable quotes."
        cta="Explore Quote & Bind"
        ctaAction={() => onNavigate("qb")}
        image={<PlaceholderFrame label="Quote comparison UI" icon="⚡" color={C.purple} />}
      />

      <SplitRow reverse
        tag="Integrations"
        title="One integration replaces the entire ecosystem"
        desc="Go live in 30 days — not the 18–24 months the industry accepts. 40+ carrier and MGA integrations, AMS connections (Applied EPIC, AMS360, Nexsure, Salesforce), premium finance, and E&S compliance — all carrier-sanctioned."
        cta="Explore Integrations"
        ctaAction={() => onNavigate("int")}
        image={<PlaceholderFrame label="Carrier integration map" icon="🔗" color={C.teal} />}
      />

      <SplitRow
        tag="Distribution Management"
        title="The operational layer raters don't have"
        desc="Broker code delegation, E&S surplus lines tax calculation, commission tracking, performance analytics, and network oversight. The enterprise distribution controls that separate infrastructure from tools."
        cta="Explore Distribution Mgmt"
        ctaAction={() => onNavigate("dm")}
        image={<PlaceholderFrame label="Analytics dashboard" icon="📊" color={C.purple} />}
      />
    </Section>

    {/* ═══ AI SECTION — Impact-focused, not feature-list ═══ */}
    <Section gradient style={{ padding: "64px 0" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <Chip color={C.purple} bg={C.purpleSoft}>CoverForce AI</Chip>
        <div style={{ marginTop: 18 }}><H2 center>Intelligence built on data no one else has</H2></div>
        <P center>9 production capabilities. 140,000+ proprietary carrier interactions. Every transaction makes the platform smarter.</P>
      </div>

      {/* Impact proof points — not feature descriptions */}
      <Grid cols={2} gap={20} style={{ marginBottom: 40 }}>
        <Card style={{ padding: 32, background: `linear-gradient(135deg, ${C.purpleSoft}, #F5F3FF)`, border: `1px solid ${C.purple}15` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <span style={{ fontSize: 20 }}>✦</span>
            <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.purple, fontFamily: "'Source Sans 3', sans-serif" }}>Submission Intelligence</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.dark, lineHeight: 1.3, fontFamily: "'Playfair Display', Georgia, serif" }}>Upload an ACORD form. AI reads it in 4 seconds. Application pre-filled with 95%+ accuracy.</div>
          <p style={{ fontSize: 14, color: C.mid, lineHeight: 1.7, margin: "14px 0 0", fontFamily: "'Source Sans 3', sans-serif" }}>AI Doc Reader, Underwriter Co-Pilot, and CodeMatch handle document extraction, carrier-specific UW questions, and NAICS classification — automatically. 80%+ reduction in manual entry.</p>
        </Card>
        <Card style={{ padding: 32, background: `linear-gradient(135deg, ${C.tealSoft}, #F0FDF9)`, border: `1px solid ${C.teal}15` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <span style={{ fontSize: 20 }}>✦</span>
            <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.tealDark, fontFamily: "'Source Sans 3', sans-serif" }}>Distribution Intelligence</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.dark, lineHeight: 1.3, fontFamily: "'Playfair Display', Georgia, serif" }}>Same risk, different carriers: Employers quotes 98.3% of used car dealers in SC. Liberty Mutual quotes 1.7%.</div>
          <p style={{ fontSize: 14, color: C.mid, lineHeight: 1.7, margin: "14px 0 0", fontFamily: "'Source Sans 3', sans-serif" }}>AI Appetite Engine knows these patterns before you submit — across 40+ carriers, 300+ industry classes, all 50 states. No rater has this data. No portal shows you this.</p>
        </Card>
      </Grid>

      <Testimonial quote="Applications processed per underwriter up 500%." name="Danny Lee" title="COO" company="International Underwriting Agency" />

      <div style={{ textAlign: "center", marginTop: 32 }}>
        <button onClick={() => onNavigate("ai")} style={{ fontSize: 15, fontWeight: 600, color: C.purple, background: "none", border: "none", cursor: "pointer", fontFamily: "'Source Sans 3', sans-serif" }}>
          See all 9 CoverForce AI capabilities →
        </button>
        <div style={{ fontSize: 12, color: C.light, marginTop: 8, fontFamily: "'Source Sans 3', sans-serif" }}>Built in partnership with OpenAI & Anthropic</div>
      </div>
    </Section>

    {/* ═══ CARRIER PROOF ═══ */}
    <Section dark>
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <H2 center>Carrier results that speak for themselves</H2>
        <P center>Named outcomes from production carrier partnerships.</P>
      </div>
      <Grid cols={4} gap={16}>
        <ProofCard carrier="Employers" headline="0% Error Rate" body="Only integration partner to achieve 0% API error rate on submission data." />
        <ProofCard carrier="Nationwide" headline="Live in 12 Weeks" body="BOP integration: under 12 weeks, less than 10 hours carrier eng time." />
        <ProofCard carrier="Chubb" headline="Trust & Quality" body="Submission quality → first wholesale partner appointed in 2+ years." />
        <ProofCard carrier="Liberty Mutual" headline="5-Point Bind Advantage" body="Bind rates 5 percentage points above national average." />
      </Grid>
    </Section>

    {/* ═══ NEW: "NOT A RATER" — Elevated differentiation ═══ */}
    <Section style={{ background: C.card, padding: "64px 0" }}>
      <div style={{ display: "flex", gap: 64, alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <SL>Why CoverForce</SL>
          <H2>This is not a comparative rater.</H2>
          <P large>Raters give agents quotes. CoverForce gives enterprises the infrastructure to run their entire distribution — with AI that makes every transaction intelligent.</P>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { title: "Full lifecycle, not just quotes", desc: "Document intake → AI extraction → multi-carrier submission → bindable quote comparison → one-click bind → payment → policy documents. End-to-end in one platform." },
            { title: "Carrier-sanctioned, bindable quotes", desc: "Not indicative rates from Rate Call 1. Every quote is carrier-approved and bindable in-platform — no click-outs, no portal logins." },
            { title: "Enterprise distribution controls", desc: "Broker code delegation, E&S compliance, commission tracking, performance analytics, white-label storefronts. Capabilities no rater offers." },
            { title: "AI from proprietary data, not bolted on", desc: "140K+ labeled carrier interactions power 9 production AI capabilities. Appetite prediction, document extraction, and UW automation built on data no rater has access to." },
            { title: "Built for the enterprise, not the individual agent", desc: "AmWins, Jencap, RT Specialty, Voldico — top-10 wholesalers run their carrier connectivity through CoverForce. This is infrastructure, not a browser tab." },
          ].map(p => (
            <div key={p.title} style={{ padding: "16px 20px", background: C.cardAlt, borderRadius: 10, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.dark, fontFamily: "'Source Sans 3', sans-serif" }}>{p.title}</div>
              <div style={{ fontSize: 13, color: C.mid, lineHeight: 1.65, marginTop: 6, fontFamily: "'Source Sans 3', sans-serif" }}>{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>

    {/* ═══ CROSS-LINKS ═══ */}
    <Section gradient>
      <SL>Explore CoverForce</SL>
      <Grid cols={3} gap={16} style={{ marginTop: 16 }}>
        {[
          { tag: "Products", id: "qb", label: "Quote & Bind Platform", desc: "The full application-to-bind workflow for commercial insurance." },
          { tag: "AI", id: "ai", label: "CoverForce AI", desc: "9 production capabilities built on proprietary insurance data." },
          { tag: "API", id: "api", label: "Developer API", desc: "RESTful API for the full application-to-bind lifecycle." },
        ].map(cl => (
          <Card key={cl.label} hover style={{ cursor: "pointer" }} onClick={() => onNavigate && onNavigate(cl.id)}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.teal, marginBottom: 8, fontFamily: "'Source Sans 3', sans-serif" }}>{cl.tag}</div>
            <H3>{cl.label}</H3>
            <p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: "8px 0 12px", fontFamily: "'Source Sans 3', sans-serif" }}>{cl.desc}</p>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.purple, fontFamily: "'Source Sans 3', sans-serif" }}>Learn more →</span>
          </Card>
        ))}
      </Grid>
    </Section>

    {/* ═══ CTA ═══ */}
    <Section hero style={{ padding: "80px 0", textAlign: "center" }}>
      <H2 center light>See why enterprises build on CoverForce</H2>
      <P center light>Request a demo or explore the API documentation.</P>
      <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 36 }}>
        <Btn primary large>Request Demo</Btn>
        <Btn ghost large onClick={() => onNavigate && onNavigate("api")}>Explore the API →</Btn>
      </div>
    </Section>
  </>
);

const ProductPage = ({ title, sub, ui, features, aiFeatures, proof, onNavigate }) => (
  <>
    <Section style={{ background: C.card, padding: "60px 0" }}>
      <H1>{title}</H1>
      <P large>{sub}</P>
      <div style={{ marginTop: 28 }}><Btn primary large>Request Demo</Btn></div>
    </Section>
    {ui && <Section dark>{ui}</Section>}
    <Section style={{ background: C.card, padding: "32px 0 0" }}>
      <SL>Key Capabilities</SL>
      {features.map((f, i) => (
        <SplitRow key={f.title} reverse={i % 2 === 1}
          title={f.title}
          desc={f.desc}
          cta={f.cta}
          ctaAction={f.ctaAction}
          image={<PlaceholderFrame label={f.title} icon={f.icon || "◇"} color={i % 2 === 0 ? C.purple : C.teal} />}
        />
      ))}
    </Section>
    <Section gradient style={{ padding: "32px 0 0" }}>
      <Chip color={C.purple} bg={C.purpleSoft}>CoverForce AI in This Workflow</Chip>
      {aiFeatures.map((f, i) => (
        <SplitRow key={f.title} reverse={i % 2 === 1}
          title={f.title}
          desc={f.desc}
          bullets={f.metric ? [f.metric] : undefined}
          image={<PlaceholderFrame label={f.title} icon="✦" color={C.purple} />}
        />
      ))}
    </Section>
    {proof && <Section dark>{proof}</Section>}
    <Section style={{ background: C.card, textAlign: "center" }}>
      <TrustBar />
      <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 20 }}>
        <Btn primary>Request a Demo</Btn>
        <Btn onClick={() => onNavigate("ai")}>Explore CoverForce AI →</Btn>
      </div>
    </Section>
  </>
);

const SolutionPage = ({ headline, heroBody, cta, chipLabel, problemTitle, problemBody, features, resultsTitle, results, whyTitle, whyPoints, testimonials, proof, crossLinks, onNavigate }) => (
  <>
    {/* Hero */}
    <Section style={{ background: C.card, padding: "60px 0" }}>
      <Chip color={C.teal}>{chipLabel || "Solutions"}</Chip>
      <div style={{ marginTop: 18 }}><H1>{headline}</H1></div>
      <P large>{heroBody}</P>
      <div style={{ marginTop: 28 }}><Btn primary large>{cta}</Btn></div>
    </Section>

    {/* The Problem — expanded */}
    <Section dark>
      <SL>{problemTitle || "The Problem"}</SL>
      <div style={{ maxWidth: 720 }}>{problemBody}</div>
    </Section>

    {/* How CoverForce Solves It — SplitRows with PlaceholderFrames */}
    <Section style={{ background: C.card, padding: "32px 0 0" }}>
      <SL>How CoverForce Solves It</SL>
      {features.map((f, i) => (
        <SplitRow key={f.title} reverse={i % 2 === 1}
          tag={f.tag}
          title={f.title}
          desc={f.desc}
          bullets={f.bullets}
          image={<PlaceholderFrame label={f.imageLabel || f.title} icon={f.icon || "◇"} color={i % 2 === 0 ? C.purple : C.teal} />}
        />
      ))}
    </Section>

    {/* Quantified Results */}
    {results && (
      <Section gradient>
        <SL>{resultsTitle || "Results"}</SL>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(results.length, 4)}, 1fr)`, gap: 20, marginTop: 16 }}>
          {results.map(r => (
            <div key={r.label} style={{ textAlign: "center", padding: 24, background: C.card, borderRadius: 14, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: C.purple, fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1 }}>{r.value}</div>
              <div style={{ fontSize: 13, color: C.mid, marginTop: 10, fontFamily: "'Source Sans 3', sans-serif", lineHeight: 1.5 }}>{r.label}</div>
            </div>
          ))}
        </div>
      </Section>
    )}

    {/* Testimonials */}
    {testimonials && testimonials.length > 0 && (
      <Section style={{ background: C.card }}>
        <SL>What Our Customers Say</SL>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 16 }}>
          {testimonials.map((t, i) => (
            <Testimonial key={i} quote={t.quote} name={t.name} title={t.title} company={t.company} />
          ))}
        </div>
      </Section>
    )}

    {/* Why CoverForce */}
    <Section dark>
      <H2>{whyTitle}</H2>
      {whyPoints && (
        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 16 }}>
          {whyPoints.map(p => (
            <div key={p.title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.teal, marginTop: 7, flexShrink: 0, boxShadow: `0 0 8px ${C.teal}50` }}/>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: C.dark, fontFamily: "'Source Sans 3', sans-serif" }}>{p.title}</div>
                <div style={{ fontSize: 14, color: C.mid, marginTop: 4, lineHeight: 1.7, fontFamily: "'Source Sans 3', sans-serif" }}>{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Section>

    {/* Additional proof */}
    {proof && <Section style={{ background: C.card }}>{proof}</Section>}

    {/* Cross-links to related pages */}
    {crossLinks && crossLinks.length > 0 && (
      <Section gradient>
        <SL>Explore Related</SL>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(crossLinks.length, 3)}, 1fr)`, gap: 16, marginTop: 16 }}>
          {crossLinks.map(cl => (
            <Card key={cl.label} hover style={{ cursor: "pointer" }} onClick={() => onNavigate && onNavigate(cl.id)}>
              <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.teal, marginBottom: 8, fontFamily: "'Source Sans 3', sans-serif" }}>{cl.tag}</div>
              <H3>{cl.label}</H3>
              <p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: "8px 0 12px", fontFamily: "'Source Sans 3', sans-serif" }}>{cl.desc}</p>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.purple, fontFamily: "'Source Sans 3', sans-serif" }}>Learn more →</span>
            </Card>
          ))}
        </div>
      </Section>
    )}

    {/* Trust + CTA */}
    <Section hero style={{ padding: "64px 0", textAlign: "center" }}>
      <TrustBar />
      <div style={{ marginTop: 20 }}><H2 center light>Ready to get started?</H2></div>
      <P center light>See how CoverForce works for your organization.</P>
      <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 28 }}>
        <Btn primary large>{cta}</Btn>
        <Btn ghost large onClick={() => onNavigate && onNavigate("api")}>Explore the API →</Btn>
      </div>
    </Section>
  </>
);

const APIPage = ({ onNavigate }) => (
  <>
    <Section hero style={{ padding: "64px 0" }}>
      <div style={{ display: "flex", gap: 48, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <div className="fade-up"><H1 light>One API. 40+ carriers.<br/>Application to bind.</H1></div>
          <div className="fade-up-d1"><P light large>Single RESTful API. Full application-to-bind lifecycle. AI endpoints for document extraction and appetite checking. Sandbox to production in 30 days.</P></div>
          <div className="fade-up-d2" style={{ display: "flex", gap: 14, marginTop: 28 }}>
            <Btn primary large>Request API Access</Btn>
            <Btn ghost large>View Documentation →</Btn>
          </div>
        </div>
        <div style={{ flex: 1 }} className="fade-up-d3"><CodeUI /></div>
      </div>
    </Section>
    <Section style={{ background: C.card }}>
      <SL>Endpoints</SL>
      <div style={{ marginTop: 16 }}>
        {[
          { ep: "/Document AI", d: "Extract structured data from ACORD forms, policies, loss runs, proposals.", ai: true },
          { ep: "/Appetite", d: "Real-time carrier eligibility by policy type, state, and NAICS.", ai: true },
          { ep: "/Quote", d: "Submit once, get quotes from 40+ carriers. Question logic server-side." },
          { ep: "/Bind", d: "Bind policy and process payment in one call. Returns policy docs." },
          { ep: "/Renewals", d: "Pre-filled from prior policies. Reduces complexity for recurring business." },
          { ep: "/Status", d: "Real-time application and quote status. Webhook support for async workflows." },
          { ep: "/Analytics", d: "Usage metrics, bind ratios, performance data." },
          { ep: "/Documents", d: "Retrieve policy docs, ACORDs, proposals." },
        ].map(e => (
          <div key={e.ep} style={{ display: "flex", gap: 20, padding: "16px 0", borderBottom: `1px solid ${C.borderLight}`, alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, width: 150, flexShrink: 0 }}>
              {e.ai && <span style={{ fontSize: 9, color: C.teal, fontWeight: 700, background: C.tealSoft, padding: "2px 6px", borderRadius: 4, border: `1px solid ${C.teal}20` }}>AI</span>}
              <span style={{ fontSize: 15, fontWeight: 700, color: C.purple, fontFamily: "'JetBrains Mono', monospace" }}>{e.ep}</span>
            </div>
            <span style={{ fontSize: 14, color: C.mid, fontFamily: "'Source Sans 3', sans-serif" }}>{e.d}</span>
          </div>
        ))}
      </div>
    </Section>
    <Section dark>
      <SL>Why Developers Build with CoverForce</SL>
      <Grid cols={3} gap={20} style={{ marginTop: 16 }}>
        <FeatureCard title="Single Integration" desc="Normalize once. 40+ carriers. New carriers added automatically. No additional dev work." />
        <FeatureCard title="30-Day Go-Live" desc="API key to production in 30 days. Sandbox, docs, and support included. Industry norm: 18–24 months." />
        <FeatureCard title="AI-Powered Endpoints" desc="Document extraction, appetite checking, classification — as standard API calls." />
      </Grid>
    </Section>
    <Section style={{ background: C.card }}>
      <SL>Use Cases</SL>
      <P>How developers and insurtechs build with the CoverForce API.</P>
      <Grid cols={3} gap={20} style={{ marginTop: 20 }}>
        <Card hover><H3>Embedded Quoting</H3><p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: "8px 0 0", fontFamily: "'Source Sans 3', sans-serif" }}>Build multi-carrier quoting into your platform or agency website.</p></Card>
        <Card hover><H3>AMS Integration</H3><p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: "8px 0 0", fontFamily: "'Source Sans 3', sans-serif" }}>Sync submissions, quotes, and bound policies with your AMS.</p></Card>
        <Card hover><H3>AI-Powered Workflows</H3><p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: "8px 0 0", fontFamily: "'Source Sans 3', sans-serif" }}>Use Document AI and Appetite endpoints to build intelligent pipelines.</p></Card>
      </Grid>
    </Section>
    <Section dark>
      <SL>Lines of Business</SL>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 12 }}>
        {["Workers' Comp", "BOP", "General Liability", "Cyber", "E&S Lines", "Professional Lines", "Commercial Auto"].map(l => <Chip key={l} color={C.purple} bg={C.purpleSoft}>{l}</Chip>)}
      </div>
      <TrustBar />
      <div style={{ display: "flex", gap: 14, marginTop: 16 }}>
        <Btn primary>Request API Access</Btn>
        <Btn>View Documentation</Btn>
      </div>
    </Section>
  </>
);

const AboutPage = ({ onNavigate }) => (
  <>
    {/* Hero */}
    <Section style={{ background: C.card, padding: "60px 0" }}>
      <H1>Building the infrastructure that makes commercial insurance distribution intelligent.</H1>
      <P large>CoverForce is the platform that top wholesalers, networks, and carriers build on — connecting the commercial insurance value chain with carrier-sanctioned integrations and AI that gets smarter with every transaction.</P>
    </Section>

    {/* Our Story — rewritten */}
    <Section dark>
      <SL>Our Story</SL>
      <div style={{ maxWidth: 720 }}>
        <P large>CoverForce was born out of a simple observation: commercial insurance needed digital infrastructure. Despite being a trillion-dollar industry, the process of quoting, binding, and managing policies remained slow, fragmented, and paper-heavy — costing agents time, limiting carriers' reach, and frustrating the business owners who depend on coverage.</P>
        <P>In 2020, three co-founders came together at the University of Pennsylvania's Innovation Labs. Behram Dinshaw had spent 25+ years in commercial distribution at Travelers and is now President of Farmers Insurance — he understood the carrier side cold. Kaivan Wadia had built and scaled advertising APIs at Amazon — he knew how to build infrastructure that works at scale. And Cyrus Karai brought insurance strategy from PwC, investment banking from Credit Suisse, and a Wharton MBA — he saw the business opportunity that connected the two worlds.</P>
        <P>From day one, CoverForce was built alongside real brokers — not in a lab. ISU Steadfast, the 2nd largest agency network in the U.S., became an early partner, and their 225+ member agencies shaped the product through real-world usage and feedback. Today, CoverForce powers distribution for 4 of the top 10 US wholesalers — including AmWins, Jencap, and RT Specialty — and is the only carrier-approved, independent infrastructure platform for commercial insurance distribution, with 9 AI capabilities built on 140,000+ proprietary carrier interactions. The infrastructure is getting smarter with every transaction.</P>
      </div>
    </Section>

    {/* Our Values */}
    <Section style={{ background: C.card }}>
      <SL>Our Values</SL>
      <Grid cols={3} gap={24}>
        {[
          { icon: "♥", title: "Be Customer Obsessed", desc: "We're insurance people who love delighting our customers — and their customers too. We focus on solving the problems of one customer deeply, because that has ripple effects across the industry." },
          { icon: "◇", title: "Innovate & Simplify", desc: "Insurance is simple in idea, complex in practice. We tackle technical conundrums to create simpler, smarter pathways between people, businesses, and the protection they need." },
          { icon: "⬡", title: "Build Security & Trust", desc: "We earn trust through world-class security and engineering. Carriers and customers rely on us to handle their most sensitive data and transactions — and we take that responsibility seriously." },
        ].map(v => (
          <Card key={v.title} style={{ textAlign: "center", padding: 32 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: C.purpleSoft, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 20 }}>{v.icon}</div>
            <H3>{v.title}</H3>
            <p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, marginTop: 10, fontFamily: "'Source Sans 3', sans-serif" }}>{v.desc}</p>
          </Card>
        ))}
      </Grid>
    </Section>

    {/* Leadership — Founders */}
    <Section dark>
      <SL>Leadership</SL>
      <Grid cols={3} gap={28}>
        {[
          { name: "Cyrus Karai", role: "CEO & Co-Founder", bio: "Wharton MBA. Chartered Accountant. Former Credit Suisse (Investment Banking) and PwC. Leads vision, strategy, and go-to-market." },
          { name: "Kaivan Wadia", role: "CTO & Co-Founder", bio: "Former Software Development Manager at Amazon. Built advertising APIs at scale. Leads engineering and product." },
          { name: "Behram Dinshaw", role: "Chairman & Co-Founder", bio: "President, Farmers Insurance. Former EVP & President, Global Small Commercial & Middle Market, Travelers. Qualified Actuary. 25+ years in insurance." },
        ].map(p => (
          <Card key={p.name} style={{ textAlign: "center", padding: 32 }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
              <Headshot name={p.name} size={96} />
            </div>
            <div style={{ fontSize: 19, fontWeight: 700, color: C.dark, fontFamily: "'Playfair Display', Georgia, serif" }}>{p.name}</div>
            <div style={{ fontSize: 13, color: C.purple, fontWeight: 600, marginTop: 4, fontFamily: "'Source Sans 3', sans-serif" }}>{p.role}</div>
            <p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, marginTop: 12, fontFamily: "'Source Sans 3', sans-serif" }}>{p.bio}</p>
          </Card>
        ))}
      </Grid>
      <div style={{ marginTop: 40, paddingTop: 32, borderTop: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 64, marginBottom: 28 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 44, fontWeight: 900, color: C.dark, letterSpacing: -2, fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1 }}>47</div>
            <div style={{ fontSize: 12, color: C.light, marginTop: 8, fontWeight: 600, fontFamily: "'Source Sans 3', sans-serif", textTransform: "uppercase", letterSpacing: 1.5 }}>Team Members</div>
          </div>
          <div style={{ width: 1, background: C.border }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 44, fontWeight: 900, color: C.dark, letterSpacing: -2, fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1 }}>35+</div>
            <div style={{ fontSize: 12, color: C.light, marginTop: 8, fontWeight: 600, fontFamily: "'Source Sans 3', sans-serif", textTransform: "uppercase", letterSpacing: 1.5 }}>Engineers</div>
          </div>
        </div>
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <span style={{ fontSize: 11, color: C.light, fontWeight: 600, fontFamily: "'Source Sans 3', sans-serif", textTransform: "uppercase", letterSpacing: 1.5 }}>Our team comes from</span>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { name: "Chubb", color: "#1A1A1A" },
            { name: "Google", color: "#4285F4" },
            { name: "Amazon", color: "#FF9900" },
            { name: "Liberty Mutual", color: "#003366" },
            { name: "Microsoft", color: "#00A4EF" },
            { name: "The Hartford", color: "#D32F2F" },
            { name: "PwC", color: "#D85604" },
            { name: "Travelers", color: "#E31937" },
            { name: "Credit Suisse", color: "#003A5C" },
          ].map(c => (
            <div key={c.name} style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "6px 14px", borderRadius: 8,
              background: `${c.color}0A`, border: `1px solid ${c.color}18`,
            }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: c.color, opacity: 0.7 }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: C.dark, fontFamily: "'Source Sans 3', sans-serif" }}>{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>

    {/* Advisory Board */}
    <Section style={{ background: C.card }}>
      <SL>Advisory Board</SL>
      <P>Industry veterans who bring decades of insurance leadership to CoverForce's strategy and growth.</P>
      <Grid cols={5} gap={16} style={{ marginTop: 24 }}>
        {[
          { name: "Bill Bloom", role: "Former EVP Technology, Data & Analytics, Operations and Claims, The Hartford. Board Member, Duck Creek Technologies & Aviva Canada." },
          { name: "Patrick Kinney", role: "Former EVP, Field Management, Travelers." },
          { name: "TJ Ryan", role: "Founder & Former CEO, ISU Steadfast — the 2nd largest US agency network." },
          { name: "Brad Brown", role: "Former Senior Director, McKinsey. Led Global Insurance Technology practice for 7 years. Trailview Partners." },
          { name: "Mary-Beth Murphy", role: "President, Shimkus Murphy. Agency advisor to CoverForce. Influential in the Iroquois network." },
        ].map(a => (
          <div key={a.name} style={{ textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
              <Headshot name={a.name} size={72} />
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.dark, fontFamily: "'Source Sans 3', sans-serif" }}>{a.name}</div>
            <p style={{ fontSize: 11, color: C.mid, lineHeight: 1.6, marginTop: 6, fontFamily: "'Source Sans 3', sans-serif" }}>{a.role}</p>
          </div>
        ))}
      </Grid>
    </Section>

    {/* Investors & Recognition */}
    <Section dark>
      <Grid cols={2} gap={40}>
        <div>
          <SL>Investors</SL>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
            {investorData.map(l => <InvestorLogo key={l.name} name={l.name} color={l.color} abbr={l.abbr} />)}
          </div>
        </div>
        <div>
          <SL>Recognition</SL>
          <P>Named to the 2025 CB Insights Insurtech 50 — recognized among the world's most innovative insurtech companies.</P>
          <div style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", background: "rgba(255,255,255,0.04)", borderRadius: 8, border: "1px solid rgba(255,255,255,0.08)" }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="#F59E0B" strokeWidth="1.5"/><text x="10" y="14" textAnchor="middle" fill="#F59E0B" fontSize="10" fontWeight="800">50</text></svg>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#F59E0B", fontFamily: "'Source Sans 3', sans-serif" }}>CB Insights Insurtech 50</span>
          </div>
        </div>
      </Grid>
    </Section>

    {/* Cross-links */}
    <Section gradient>
      <SL>Explore CoverForce</SL>
      <Grid cols={3} gap={16} style={{ marginTop: 16 }}>
        {[
          { tag: "Products", id: "qb", label: "Quote & Bind Platform", desc: "The full application-to-bind workflow for commercial insurance." },
          { tag: "AI", id: "ai", label: "CoverForce AI", desc: "9 production capabilities built on proprietary insurance data." },
          { tag: "API", id: "api", label: "Developer API", desc: "RESTful API for the full application-to-bind lifecycle." },
        ].map(cl => (
          <Card key={cl.label} hover style={{ cursor: "pointer" }} onClick={() => onNavigate && onNavigate(cl.id)}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.teal, marginBottom: 8, fontFamily: "'Source Sans 3', sans-serif" }}>{cl.tag}</div>
            <H3>{cl.label}</H3>
            <p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: "8px 0 12px", fontFamily: "'Source Sans 3', sans-serif" }}>{cl.desc}</p>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.purple, fontFamily: "'Source Sans 3', sans-serif" }}>Learn more →</span>
          </Card>
        ))}
      </Grid>
    </Section>

    {/* CTA */}
    <Section hero style={{ padding: "64px 0", textAlign: "center" }}>
      <H2 center light>See CoverForce in action</H2>
      <P center light>Request a demo or explore the API documentation.</P>
      <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 28 }}>
        <Btn primary large>Request Demo</Btn>
        <Btn ghost large onClick={() => onNavigate && onNavigate("api")}>Explore the API →</Btn>
      </div>
    </Section>
  </>
);

// AI Page (from sitemap)
const AIPage = ({ onNavigate }) => (
  <>
    <Section hero>
      <div style={{ textAlign: "center" }}>
        <div className="fade-up"><Chip color={C.teal} bg="rgba(0,212,170,0.12)" style={{ marginBottom: 24, borderColor: "rgba(0,212,170,0.2)" }}>CoverForce AI</Chip></div>
        <div className="fade-up-d1"><H1 center light>The intelligence layer for<br/>commercial insurance distribution</H1></div>
        <div className="fade-up-d2"><P center light large>9 production AI capabilities. 3 more on the horizon. Every one built on proprietary insurance data.</P></div>
        <div className="fade-up-d3" style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 32 }}>
          <Btn primary large>Request Demo</Btn>
          <Btn ghost large>See product family ↓</Btn>
        </div>
      </div>
    </Section>
    <Section style={{ background: C.card, padding: "32px 0 0" }}>
      <SL>Submission Intelligence</SL>
      <P>AI that gets data in, understands it, and prepares it for carriers.</P>

      <SplitRow
        tag="Document Intake"
        title="AI Doc Reader"
        desc="Upload any insurance document — ACORDs, loss runs, proposals, prior policies. AI reads it, extracts data, and pre-fills the application. Supports multiple uploads across all LOBs and 40+ carriers."
        bullets={["95%+ extraction accuracy", "Works with scanned PDFs and images", "Multi-document batch processing"]}
        image={<PlaceholderFrame label="Document extraction UI" icon="✦" color={C.purple} />}
      />

      <SplitRow reverse
        tag="Underwriting Automation"
        title="AI Underwriter Co-Pilot"
        desc="Auto-populates carrier-specific UW answers from documents and prior submissions. Adapts as carrier requirements change across all 40+ integrations."
        bullets={["80%+ less manual entry", "Learns from prior submissions", "Carrier-specific question mapping"]}
        image={<PlaceholderFrame label="UW question auto-fill" icon="✦" color={C.teal} />}
      />

      <SplitRow
        tag="Email Automation"
        title="AI Inbox"
        desc="Reads inbound emails, extracts structured data, generates API-ready applications, and routes to carriers. No human touch required."
        bullets={["Zero-touch email → application pipeline", "Attachment parsing included", "Auto-routes to best-fit carriers"]}
        image={<PlaceholderFrame label="Email ingestion flow" icon="✦" color={C.purple} />}
      />

      <SplitRow reverse
        tag="Classification"
        title="AI CodeMatch"
        desc="Translates between NAICS codes and carrier-specific classification systems. Reduces declinations caused by industry code mismatches."
        bullets={["900+ codes mapped", "Cross-carrier translation", "Reduces misclassification declines"]}
        image={<PlaceholderFrame label="Code mapping interface" icon="✦" color={C.teal} />}
      />
    </Section>
    <Section dark style={{ padding: "32px 0 0" }}>
      <SL>Distribution Intelligence</SL>
      <P>AI that routes, unifies, and expands market reach.</P>

      <SplitRow
        tag="Carrier Matching"
        title="AI Appetite Engine"
        desc="Real-time carrier appetite checks before submission. Pre-qualify at intake so agents never waste time on carriers that won't quote."
        bullets={["40+ carriers · 300+ industry classes", "State-by-state appetite mapping", "Updates as carrier appetite shifts"]}
        image={<PlaceholderFrame label="Appetite matching UI" icon="✦" color={C.teal} />}
      />

      <SplitRow reverse
        tag="Form Intelligence"
        title="AI SmartForm & Market Reach"
        desc="Merges overlapping UW questions into a unified set — fewer questions, fewer errors, faster quoting. Plus, package and route submissions to carriers outside the direct API network."
        bullets={["Unified question sets across carriers", "Route to non-integrated markets", "Reduces duplicate data entry"]}
        image={<PlaceholderFrame label="Smart form builder" icon="✦" color={C.purple} />}
      />

      <SplitRow
        tag="Integration & Guidance"
        title="AI Connect & AI Assistant"
        desc="AI-accelerated carrier integrations get new carriers online faster. Plus a conversational AI assistant that guides agents through the quoting and submission workflow in real time."
        bullets={["Faster carrier onboarding per quarter", "Conversational agent guidance", "Live in production today"]}
        image={<PlaceholderFrame label="Agent assistant chat" icon="✦" color={C.teal} />}
      />
    </Section>
    <Section hero style={{ padding: "64px 0" }}>
      <div style={{ textAlign: "center" }}>
        <H2 center light>Intelligence built on data no one else has</H2>
        <P center light>140,000+ labeled carrier interactions. Same risk, dramatically different outcomes.</P>
      </div>
      <Grid cols={3} gap={16} style={{ marginTop: 32 }}>
        {[
          { t: "Used Car Dealers, SC", a: "Employers: 98.3%", b: "Liberty Mutual: 1.7%" },
          { t: "Child Care, PA", a: "Employers: 85%", b: "Chubb: 0%" },
          { t: "Restaurants, TX", a: "GAIG: 72%", b: "Travelers: 12%" },
        ].map(d => (
          <Card key={d.t} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(4px)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 12, fontFamily: "'Source Sans 3', sans-serif" }}>{d.t}</div>
            <div style={{ fontSize: 16, color: C.teal, fontWeight: 700, fontFamily: "'Source Sans 3', sans-serif" }}>{d.a}</div>
            <div style={{ fontSize: 16, color: "#FF7B7B", fontWeight: 700, marginTop: 4, fontFamily: "'Source Sans 3', sans-serif" }}>{d.b}</div>
          </Card>
        ))}
      </Grid>
      <div style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "rgba(255,255,255,0.35)", fontStyle: "italic", fontFamily: "'Source Sans 3', sans-serif" }}>
        All intelligence derived from anonymized, aggregated patterns.
      </div>
    </Section>
    <Section style={{ background: C.card }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <H2>On the Horizon</H2>
        <Chip color={C.warnText} bg={C.warn}>Coming Soon</Chip>
      </div>
      <Grid cols={3} gap={20}>
        {[
          { t: "AI Predict", d: "ML models predicting quote probability before submission.", b: "140K+ labeled interactions" },
          { t: "AI Optimize", d: "Suggests submission changes to improve response rates.", b: "Cross-carrier data" },
          { t: "AI Benchmark", d: "Market-competitive rate analysis from proprietary data.", b: "Real premium data, 40+ carriers" },
        ].map(p => (
          <Card key={p.t} style={{ borderTop: `3px dashed ${C.warnText}40`, background: C.warn }}>
            <H3>{p.t}</H3>
            <p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: "8px 0 12px", fontFamily: "'Source Sans 3', sans-serif" }}>{p.d}</p>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.warnText, fontFamily: "'Source Sans 3', sans-serif" }}>Backed by: {p.b}</div>
          </Card>
        ))}
      </Grid>
    </Section>
    <Section hero style={{ padding: "64px 0", textAlign: "center" }}>
      <H2 center light>See CoverForce AI in action</H2>
      <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 24 }}>
        <Btn primary large>Request Demo</Btn>
        <Btn ghost large onClick={() => onNavigate("api")}>Explore the API →</Btn>
      </div>
    </Section>
  </>
);




// ═══════════════════════════════════════════════════════════════
// 2026 CARRIER API INDEX PAGE
// ═══════════════════════════════════════════════════════════════

const carrierData = [
  { name: "AmTrust", lobs: ["WC", "BOP", "GL", "Cyber"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Travelers", lobs: ["WC", "BOP", "GL"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Liberty Mutual", lobs: ["WC", "BOP", "GL"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Chubb", lobs: ["WC", "BOP", "GL", "Cyber"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Nationwide", lobs: ["WC", "BOP"], status: "live", quote: true, bind: true, appetite: true },
  { name: "CNA", lobs: ["WC", "BOP", "GL"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Employers", lobs: ["WC"], status: "live", quote: true, bind: true, appetite: true },
  { name: "GAIG", lobs: ["WC", "BOP", "GL"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Markel", lobs: ["WC", "BOP", "GL"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Guard (Berkshire)", lobs: ["WC", "BOP", "GL"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Coalition", lobs: ["Cyber"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Hiscox", lobs: ["GL", "Cyber", "Prof."], status: "live", quote: true, bind: true, appetite: true },
  { name: "Coterie", lobs: ["BOP", "GL"], status: "live", quote: true, bind: true, appetite: true },
  { name: "biBERK", lobs: ["WC", "BOP", "GL"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Pie Insurance", lobs: ["WC"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Cowbell", lobs: ["Cyber"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Republic Indemnity", lobs: ["WC"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Merchants", lobs: ["WC", "BOP"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Penn America (E&S)", lobs: ["GL", "BOP"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Crum & Forster (E&S)", lobs: ["GL"], status: "live", quote: true, bind: true, appetite: true },
  { name: "Hartford", lobs: ["WC", "BOP", "GL", "Auto"], status: "api_available", quote: true, bind: false, appetite: false },
  { name: "Zurich", lobs: ["WC", "GL", "Auto"], status: "api_available", quote: true, bind: false, appetite: false },
  { name: "Hanover", lobs: ["WC", "BOP", "GL"], status: "api_available", quote: true, bind: false, appetite: false },
  { name: "ICW Group", lobs: ["WC"], status: "api_available", quote: true, bind: false, appetite: false },
  { name: "State Auto", lobs: ["WC", "BOP", "GL"], status: "api_available", quote: false, bind: false, appetite: false },
];

const StatusBadge = ({ status }) => {
  const styles = {
    live: { bg: C.tealSoft, color: C.tealDark, border: `1px solid ${C.teal}25`, label: "Live on CoverForce" },
    api_available: { bg: C.purpleSoft, color: C.purple, border: `1px solid ${C.purple}25`, label: "API Available" },
  };
  const s = styles[status];
  return <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 6, background: s.bg, color: s.color, border: s.border, whiteSpace: "nowrap" }}>{s.label}</span>;
};

const CheckMark = ({ yes }) => <span style={{ fontSize: 13, color: yes ? C.teal : C.xlight, fontWeight: 700 }}>{yes ? "\u2713" : "\u2014"}</span>;

const CarrierAPIIndexPage = ({ onNavigate }) => {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? carrierData : carrierData.filter(c => c.status === filter);
  const liveCount = carrierData.filter(c => c.status === "live").length;
  return (
    <>
      <Section hero>
        <div style={{ textAlign: "center" }}>
          <div className="fade-up"><Chip color="rgba(255,255,255,0.7)" bg="rgba(255,255,255,0.08)" style={{ borderColor: "rgba(255,255,255,0.12)" }}>Industry Reference</Chip></div>
          <div className="fade-up-d1" style={{ marginTop: 20 }}><H1 center light>2026 Carrier API Index</H1></div>
          <div className="fade-up-d2"><P center light large>The definitive guide to carrier API readiness in commercial insurance. Which carriers have APIs, what lines they support, and what capabilities are available.</P></div>
          <div className="fade-up-d2" style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 36 }}>
            {[{ v: carrierData.length, l: "Carriers Tracked" }, { v: liveCount, l: "Live on CoverForce" }, { v: "7", l: "Lines of Business" }].map(s => (
              <div key={s.l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 42, fontWeight: 900, color: s.l.includes("Live") ? "#fff" : C.teal, fontFamily: "'Playfair Display', Georgia, serif" }}>{s.v}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontFamily: "'Source Sans 3', sans-serif" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section style={{ background: C.card, padding: "24px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 8 }}>
            {[{ id: "all", label: "All Carriers" }, { id: "live", label: "Live on CoverForce" }, { id: "api_available", label: "API Available" }].map(f => (
              <button key={f.id} onClick={() => setFilter(f.id)} style={{ padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 600, fontFamily: "'Source Sans 3', sans-serif", cursor: "pointer", background: filter === f.id ? C.purple : "transparent", color: filter === f.id ? "#fff" : C.mid, border: filter === f.id ? "none" : `1px solid ${C.border}`, transition: "all 0.2s" }}>{f.label}</button>
            ))}
          </div>
          <span style={{ fontSize: 13, color: C.light, fontFamily: "'Source Sans 3', sans-serif" }}>{filtered.length} carriers</span>
        </div>
      </Section>
      <Section style={{ background: C.bg, padding: "0 0 60px" }}>
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "200px 200px 160px 80px 80px 80px", padding: "14px 20px", background: C.dark, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: "rgba(255,255,255,0.5)", fontFamily: "'Source Sans 3', sans-serif" }}>
            <span>Carrier</span><span>Lines of Business</span><span>Status</span><span style={{ textAlign: "center" }}>Quote</span><span style={{ textAlign: "center" }}>Bind</span><span style={{ textAlign: "center" }}>Appetite</span>
          </div>
          {filtered.map((c, i) => (
            <div key={c.name} style={{ display: "grid", gridTemplateColumns: "200px 200px 160px 80px 80px 80px", padding: "14px 20px", alignItems: "center", background: i % 2 === 0 ? C.card : C.cardAlt, borderTop: `1px solid ${C.borderLight}` }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: C.dark, fontFamily: "'Source Sans 3', sans-serif" }}>{c.name}</span>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {c.lobs.map(l => <span key={l} style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 4, background: C.cardAlt, color: C.mid, border: `1px solid ${C.borderLight}` }}>{l}</span>)}
              </div>
              <StatusBadge status={c.status} />
              <span style={{ textAlign: "center" }}><CheckMark yes={c.quote} /></span>
              <span style={{ textAlign: "center" }}><CheckMark yes={c.bind} /></span>
              <span style={{ textAlign: "center" }}><CheckMark yes={c.appetite} /></span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, fontSize: 12, color: C.light, fontFamily: "'Source Sans 3', sans-serif", fontStyle: "italic" }}>Last updated March 2026. Carrier capabilities may change. Contact CoverForce for the most current integration status.</div>
      </Section>
      <Section gradient>
        <Grid cols={3} gap={20}>
          <Card hover style={{ cursor: "pointer" }} onClick={() => onNavigate("appetite_guide")}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.teal, marginBottom: 8, fontFamily: "'Source Sans 3', sans-serif" }}>Interactive Tool</div>
            <H3>Appetite Guide</H3>
            <p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: "8px 0 12px", fontFamily: "'Source Sans 3', sans-serif" }}>Check real-time carrier appetite for your risk — by state, industry, and line of business.</p>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.purple, fontFamily: "'Source Sans 3', sans-serif" }}>Check appetite →</span>
          </Card>
          <Card hover style={{ cursor: "pointer" }} onClick={() => onNavigate("sol_c")}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.teal, marginBottom: 8, fontFamily: "'Source Sans 3', sans-serif" }}>For Carriers</div>
            <H3>Partner with CoverForce</H3>
            <p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: "8px 0 12px", fontFamily: "'Source Sans 3', sans-serif" }}>Reach 15,000+ agencies through one integration. 30 days to production.</p>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.purple, fontFamily: "'Source Sans 3', sans-serif" }}>Learn more →</span>
          </Card>
          <Card hover style={{ cursor: "pointer" }} onClick={() => onNavigate("api")}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.teal, marginBottom: 8, fontFamily: "'Source Sans 3', sans-serif" }}>API</div>
            <H3>Build with CoverForce</H3>
            <p style={{ fontSize: 13, color: C.mid, lineHeight: 1.7, margin: "8px 0 12px", fontFamily: "'Source Sans 3', sans-serif" }}>Single RESTful API — application to bind, with AI endpoints.</p>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.purple, fontFamily: "'Source Sans 3', sans-serif" }}>Explore API →</span>
          </Card>
        </Grid>
      </Section>
    </>
  );
};


// ═══════════════════════════════════════════════════════════════
// APPETITE GUIDE PAGE (standalone public-facing tool)
// ═══════════════════════════════════════════════════════════════

const AppetiteGuidePage = ({ onNavigate }) => {
  const mockResults = [
    { carrier: "Travelers", status: "IN_APPETITE" },
    { carrier: "CNA", status: "IN_APPETITE" },
    { carrier: "GAIG", status: "IN_APPETITE" },
    { carrier: "Markel", status: "IN_APPETITE" },
    { carrier: "Guard (Berkshire)", status: "IN_APPETITE" },
    { carrier: "Pie Insurance", status: "IN_APPETITE" },
    { carrier: "biBERK", status: "IN_APPETITE" },
    { carrier: "AmTrust", status: "MAYBE_IN_APPETITE" },
    { carrier: "Liberty Mutual", status: "NOT_IN_APPETITE" },
    { carrier: "Chubb", status: "NOT_IN_APPETITE" },
    { carrier: "Employers", status: "NOT_IN_APPETITE" },
  ];

  const statusStyles = {
    IN_APPETITE: { color: C.tealDark, bg: C.tealSoft, border: `1px solid ${C.teal}25`, label: "In Appetite", icon: "\u2713" },
    MAYBE_IN_APPETITE: { color: C.warnText, bg: C.warn, border: `1px solid ${C.warnText}25`, label: "May Quote", icon: "?" },
    NOT_IN_APPETITE: { color: C.light, bg: C.cardAlt, border: `1px solid ${C.border}`, label: "Not in Appetite", icon: "\u2014" },
  };

  const selectStyle = { padding: "12px 16px", borderRadius: 10, fontSize: 15, fontFamily: "'Source Sans 3', sans-serif", border: `1.5px solid ${C.border}`, background: C.card, color: C.dark, width: "100%", appearance: "none", cursor: "pointer" };
  const inCount = mockResults.filter(r => r.status === "IN_APPETITE").length;

  return (
    <>
      <Section hero>
        <div style={{ textAlign: "center" }}>
          <div className="fade-up"><Chip color={C.teal} bg="rgba(0,212,170,0.12)" style={{ borderColor: "rgba(0,212,170,0.2)" }}>Powered by CoverForce API</Chip></div>
          <div className="fade-up-d1" style={{ marginTop: 20 }}><H1 center light>Real-Time Appetite Checker</H1></div>
          <div className="fade-up-d2"><P center light large>Check carrier appetite before you submit. See which of our 40+ integrated carriers will quote your risk — by state, industry, and line of business.</P></div>
        </div>
      </Section>

      <Section style={{ background: C.card, padding: "48px 0" }}>
        <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.08)" }}>
          <div style={{ background: C.dark, padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.teal, boxShadow: `0 0 8px ${C.teal}60` }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.7)", fontFamily: "'Source Sans 3', sans-serif" }}>Carrier Appetite Checker</span>
            </div>
            <span style={{ fontSize: 11, color: C.teal, fontWeight: 600, fontFamily: "'Source Sans 3', sans-serif" }}>Live API · 40+ carriers</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", minHeight: 480 }}>
            <div style={{ padding: 28, borderRight: `1px solid ${C.borderLight}`, background: C.cardAlt }}>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, color: C.light, marginBottom: 20, fontFamily: "'Source Sans 3', sans-serif" }}>Check Carrier Appetite</div>
              {[["State", ["TX","NY","CA","FL","PA","IL","OH","GA","NC","NJ","MA","VA","WA","CO","AZ","MN","WI","MO","TN","OR"]],
                ["Policy Type", ["Workers' Comp","Business Owners Policy","General Liability","Cyber Liability","Professional Liability","Inland Marine"]],
                ["Industry (NAICS)", ["Full-Service Restaurants (722511)","Custom Computer Programming (541511)","Plumbing & HVAC (238220)","Physician Offices (621111)","Auto Repair (811111)","Commercial Construction (236220)","Janitorial Services (561720)","Barber Shops & Salons (812111)"]]
              ].map(([label, options]) => (
                <div key={label} style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: C.mid, marginBottom: 8, display: "block", fontFamily: "'Source Sans 3', sans-serif" }}>{label}</label>
                  <select style={selectStyle}>{options.map(o => <option key={o}>{o}</option>)}</select>
                </div>
              ))}
              <button style={{ width: "100%", padding: "14px 0", borderRadius: 10, fontSize: 15, fontWeight: 700, fontFamily: "'Source Sans 3', sans-serif", cursor: "pointer", background: `linear-gradient(135deg, ${C.purple}, #3A2CC0)`, color: "#fff", border: "none", boxShadow: `0 4px 16px ${C.purple}40` }}>Check Appetite</button>
              <div style={{ marginTop: 16, fontSize: 12, color: C.light, lineHeight: 1.7, fontFamily: "'Source Sans 3', sans-serif" }}>Checks real-time appetite across all carriers integrated on the CoverForce platform.</div>
            </div>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: C.dark, fontFamily: "'Source Sans 3', sans-serif" }}>Full-Service Restaurants · TX · Workers' Comp</div>
                  <div style={{ fontSize: 13, color: C.light, marginTop: 3, fontFamily: "'Source Sans 3', sans-serif" }}>NAICS 722511 · {inCount} of {mockResults.length} carriers in appetite</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                {Object.entries(statusStyles).map(([key, s]) => (
                  <div key={key} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: s.color, fontWeight: 600, fontFamily: "'Source Sans 3', sans-serif" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />{s.label}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {mockResults.map(r => {
                  const s = statusStyles[r.status];
                  return (
                    <div key={r.carrier} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderRadius: 10, background: s.bg, border: s.border }}>
                      <span style={{ fontSize: 15, fontWeight: 600, color: C.dark, fontFamily: "'Source Sans 3', sans-serif" }}>{r.carrier}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: s.color, fontFamily: "'Source Sans 3', sans-serif" }}>{s.label}</span>
                        <span style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.icon}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section gradient style={{ textAlign: "center" }}>
        <H2 center>Want appetite matching built into your workflow?</H2>
        <P center>The AI Appetite Engine pre-qualifies every submission automatically — before it reaches an underwriter. Available via API, platform, or white-label storefront.</P>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 28 }}>
          <Btn primary large>Request API Access</Btn>
          <Btn onClick={() => onNavigate("ai")}>Explore CoverForce AI →</Btn>
        </div>
      </Section>
    </>
  );
};

// ═══════════════════════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════════════════════

export default function CoverForceWebsite() {
  const [page, setPage] = useState("home");
  const ref = useRef(null);
  const nav = useCallback((p) => {
    setPage(p);
    window.scrollTo?.(0, 0);
    if (ref.current) ref.current.scrollTop = 0;
  }, []);

  const qbFeatures = [
    { title: "Enterprise Multi-Carrier Submission", desc: "One application reaches 40+ carrier-sanctioned integrations simultaneously. Dynamic question logic adapts per carrier's requirements — no rekeying, no portal logins, no workflow variance across your organization." },
    { title: "Bindable Quote Comparison", desc: "Every quote is carrier-approved and bindable in-platform — not indicative Rate Call 1 estimates. Side-by-side comparison with full coverage details. Customer-ready PDF proposals generated in seconds." },
    { title: "One-Click Bind & Payment", desc: "Bind and pay in a single action. Premium finance via IPFS integrated into the workflow. Policy documents available immediately. No click-outs to carrier portals to complete the transaction." },
    { title: "Broker Code & Access Controls", desc: "Carrier broker codes managed at the firm, office, or producer level. Configurable access rules determine which producers can quote which carriers. Full audit trail on placement activity." },
    { title: "E&S Compliance Built In", desc: "Surplus lines taxes calculated automatically by state via InsCipher. Wholesaler fee strategies configurable by carrier and jurisdiction. Covering letter generation for retail agents. Admitted-to-E&S transition handled in-platform." },
    { title: "AMS Sync & Renewals", desc: "Applied EPIC, AMS360, Nexsure, and Salesforce — two-way sync keeps submissions, quotes, and policies current. Renewals pre-filled from prior submissions for less re-keying across cycles." },
  ];

  return (
    <div ref={ref} style={{ fontFamily: "'Source Sans 3', sans-serif", color: C.text, background: C.bg, minHeight: "100vh" }}>
      <style>{globalCSS}</style>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Source+Sans+3:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />

      <Navbar onNavigate={nav} page={page} />

      {page === "home" && <HomePage onNavigate={nav} />}

      {page === "qb" && (
        <ProductPage title="Application to bind. One enterprise workflow." sub="Replace dozens of carrier portals with a single, standardized application-to-bind workflow across your organization. Carrier-sanctioned integrations, bindable quotes, dynamic question logic, one-click binding, payment, E&S compliance, and broker code controls — not just a quoting tool."
          ui={<QuoteTableUI />} features={qbFeatures}
          aiFeatures={[
            { title: "AI Doc Reader", desc: "Upload ACORDs, loss runs, prior policies. AI pre-fills the application.", metric: "95%+ accuracy" },
            { title: "AI Underwriter Co-Pilot", desc: "Auto-answers carrier UW questions across all integrations.", metric: "80%+ reduction" },
            { title: "AI Inbox", desc: "Email a submission → AI creates application → routes to carriers.", metric: "Zero-touch" },
          ]}
          proof={<Testimonial quote="Applications processed per underwriter up 500%." name="Danny Lee" title="COO" company="International Underwriting Agency" />}
          onNavigate={nav}
        />
      )}

      {page === "dm" && (
        <ProductPage title="The operational layer that raters and portals don't have." sub="Broker code delegation, E&S compliance, commission tracking, performance analytics, and network oversight — the enterprise distribution controls that separate infrastructure from tools. Built for wholesalers, networks, and large brokerages managing hundreds of producers and carrier relationships."
          ui={<DashboardUI />}
          features={[
            { title: "Broker Code Management", desc: "Delegate and manage carrier broker codes across your network — at the firm, office, team, or individual producer level. Configurable access rules, BOR controls, and full audit trail without calling each carrier." },
            { title: "Performance Reporting", desc: "Real-time dashboards on submission volume, quote rates, bind rates, and premium — by carrier, producer, LOB, office, and region. Know where business is flowing and where it's stalling." },
            { title: "Commission Tracking", desc: "Streamline commission calculations with placement data pulled directly from your bound policies. Attribution by producer, carrier, and LOB." },
            { title: "E&S Compliance", desc: "Surplus lines taxes calculated automatically by state. Wholesaler fee strategies configurable by carrier and jurisdiction — fixed, percentage, or threshold-based. Covering letters auto-generated." },
            { title: "Network Oversight", desc: "Multi-agency administration. View and manage activity across your entire network from a single pane. Onboard new agencies in days with self-service carrier access and permissions." },
            { title: "White-Label Storefronts", desc: "Your brand at every touchpoint. Customer-facing digital storefronts for self-service quoting — embedded into any website or agent portal. Your carriers, your workflow, your branding." },
          ]}
          aiFeatures={[
            { title: "AI Appetite Engine", desc: "Pre-qualify every submission at intake against real-time carrier appetite. Route only to carriers likely to quote — across 40+ carriers, 300+ industry classes, all 50 states.", metric: "Reduces wasted submissions" },
            { title: "AI SmartForm", desc: "Merges overlapping UW questions across carriers into unified, deduplicated question sets. Fewer questions, fewer errors, faster multi-carrier quoting.", metric: "Less duplicate entry" },
            { title: "AI-Powered Analytics", desc: "Identify placement patterns, carrier performance trends, and producer efficiency signals from your submission data. Intelligence that compounds with every transaction.", metric: "Built on 140K+ interactions" },
          ]}
          proof={<div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: C.dark, fontFamily: "'Playfair Display', Georgia, serif" }}>AmTrust + Local Edge</div>
            <P center>Six figures in GWP within month one. 185+ member agencies with self-service quoting.</P>
          </div>}
          onNavigate={nav}
        />
      )}

      {page === "int" && (
        <ProductPage title="One integration point. The entire ecosystem." sub="Connect to 40+ carriers and MGAs, your AMS, premium finance, and E&S compliance — all through CoverForce. Live in 30 days."
          ui={
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 56, margin: "24px 0 32px" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 64, fontWeight: 900, color: C.teal, letterSpacing: -4, fontFamily: "'Playfair Display', Georgia, serif" }}>30</div>
                  <div style={{ fontSize: 15, color: C.mid, fontWeight: 600 }}>Days with CoverForce</div>
                </div>
                <div style={{ fontSize: 28, color: C.xlight, fontWeight: 300 }}>vs.</div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 64, fontWeight: 900, color: C.xlight, letterSpacing: -4, fontFamily: "'Playfair Display', Georgia, serif" }}>18-24</div>
                  <div style={{ fontSize: 15, color: C.light, fontWeight: 600 }}>Months industry norm</div>
                </div>
              </div>
              <Card style={{ textAlign: "center", background: C.tealSoft, border: "none" }}>
                <P center>Nationwide: BOP integration live in 12 weeks, less than 10 hours of carrier engineering.</P>
              </Card>
            </div>
          }
          features={[
            { title: "Carrier Map", desc: "40+ carrier & MGA integrations. Carrier-sanctioned, carrier-controlled appetite and access rules. WC, BOP, GL, Cyber, E&S, Professional Lines, Commercial Auto.", cta: "Check real-time carrier appetite", ctaAction: () => nav("appetite_guide") },
            { title: "AMS Connections", desc: "Applied EPIC, AMS360, Nexsure, and Salesforce. Two-way sync keeps submissions, quotes, and policies current." },
            { title: "Premium Finance & E&S", desc: "IPFS premium finance integrated into the bind workflow. E&S Taxes & Fees built into the platform." },
            { title: "AI Inbox", desc: "Inbound submission emails are parsed, structured, and routed into the quoting workflow automatically — zero human touch. Attachments extracted, applications created, carriers matched." },
          ]}
          aiFeatures={[
            { title: "AI Connect", desc: "AI-accelerated carrier integrations. Faster onboarding of new carriers.", metric: "More per quarter" },
            { title: "AI CodeMatch", desc: "900+ NAICS codes mapped to carrier-specific classification systems.", metric: "Fewer mismatches" },
          ]}
          proof={null}
          onNavigate={nav}
        />
      )}

      {page === "api" && <APIPage onNavigate={nav} />}
      {page === "carrier_index" && <CarrierAPIIndexPage onNavigate={nav} />}
      {page === "appetite_guide" && <AppetiteGuidePage onNavigate={nav} />}
      {page === "ai" && <AIPage onNavigate={nav} />}
      {page === "about" && <AboutPage onNavigate={nav} />}

      {page === "sol_w" && (
        <SolutionPage
          headline="Scale your distribution without scaling your headcount."
          heroBody="Your submission volume is growing. Your team isn't. CoverForce gives wholesalers and networks the infrastructure to automate distribution workflows and the AI to make every submission intelligent — from intake to bind."
          cta="See CoverForce for Your Network"
          chipLabel="For Wholesalers & Networks"
          onNavigate={nav}
          crossLinks={[
            { tag: "Product", id: "qb", label: "Quote & Bind", desc: "The full application-to-bind workflow your agents use daily." },
            { tag: "Product", id: "dm", label: "Distribution Management", desc: "Broker codes, performance analytics, and network oversight." },
            { tag: "AI", id: "ai", label: "CoverForce AI", desc: "9 AI capabilities purpose-built for insurance workflows." },
          ]}
          problemTitle="The Wholesaler's Dilemma"
          problemBody={<>
            <P large>Every new dollar of premium requires another person reading emails, re-keying data, and routing submissions. Your underwriters are spending their talent on data entry instead of placement strategy. Inbound submissions arrive via email attachments with inconsistent formatting. ACORDs are incomplete. Sales, underwriting, and ops have no unified system for quote tracking.</P>
            <P>Meanwhile, your retail agents expect speed. They're comparing your turnaround time to every other wholesaler — and to carriers that have gone direct. If your quoting takes four days when it could take two, you're losing business you'll never know about.</P>
            <P>And for E&S lines — where your highest-value placements live — the complexity multiplies. State-specific surplus lines taxes, filing requirements, fee strategies that vary by carrier and jurisdiction. Managing this manually across hundreds of agents is unsustainable.</P>
          </>}
          features={[
            { tag: "Submission Intake", title: "AI Inbox & Document Reader", desc: "Inbound emails are automatically parsed into structured applications. ACORDs, loss runs, and proposals are read by AI with 95%+ accuracy and auto-filled — eliminating the manual rekeying that consumes your underwriters' days.", bullets: ["Zero-touch email → application pipeline", "95%+ document extraction accuracy", "Multi-document batch processing"], icon: "✦", imageLabel: "AI email ingestion flow" },
            { tag: "Carrier Matching", title: "AI Appetite Engine & Smart Routing", desc: "Every submission is pre-qualified against real-time carrier appetite before it reaches an underwriter. Your team stops wasting cycles on carriers that won't quote — and agents get faster answers.", bullets: ["Real-time appetite checks across 40+ carriers", "Pre-qualify by state, NAICS, and account size", "Declination auto-routing to E&S fallback markets"], icon: "✦", imageLabel: "Appetite matching dashboard" },
            { tag: "Broker Management", title: "Broker Code Delegation & Network Controls", desc: "Manage and delegate carrier broker codes to downstream agencies and producers without giving up control. Configurable access rules, agent-level permissions, and full audit trail — all from a single dashboard.", bullets: ["Delegate codes at network, agency, or agent level", "Configurable carrier access and BOR controls", "One login, one workflow for all appointed carriers"], icon: "📊", imageLabel: "Broker code management UI" },
            { tag: "E&S Compliance", title: "E&S Taxes, Fees & Surplus Lines Filing", desc: "CoverForce handles the admitted-to-E&S transition within the platform. State-specific surplus lines taxes are calculated automatically via InsCipher integration. Wholesaler-specific fee strategies — fixed, percentage-based, or threshold-based — are fully configurable by carrier and state.", bullets: ["Automated surplus lines tax calculation by state", "Configurable wholesaler fee strategies (fixed, %, threshold)", "Covering letter generation for retail agents", "Role-based controls: wholesaler vs. retail agent visibility"], icon: "🛡️", imageLabel: "E&S tax calculation flow" },
            { tag: "Analytics", title: "Performance Reporting & Benchmarking", desc: "Real-time dashboards on submission volume, quote rates, bind rates, and premium — by carrier, agent, LOB, and region. Generate custom reports for commission calculations and book-of-business analysis.", bullets: ["Pipeline visibility by user, carrier, and region", "Commission payment calculations", "Lead source attribution and tracking"], icon: "📊", imageLabel: "Performance dashboard" },
            { tag: "Digital Distribution", title: "White-Label Digital Storefronts", desc: "Enable self-service access for your retail agencies through customer-facing digital storefronts. Your branding, your carriers, your workflow — embedded into any website or agent portal.", bullets: ["Fully branded quoting experience", "Self-service agent access", "Scales distribution without scaling headcount"], icon: "🏢", imageLabel: "White-label storefront" },
          ]}
          resultsTitle="Results from TrustAdvisors"
          results={[
            { value: "2×", label: "Quoting volume without adding headcount" },
            { value: "50%", label: "Reduction in underwriter intake time" },
            { value: "40%", label: "Improvement in submission completeness" },
            { value: "<2 days", label: "Quoting turnaround (from 4 days)" },
          ]}
          testimonials={[
            { quote: "This is the first time we've implemented a program throughout our group that has not had one negative feedback.", name: "Jerry Vollmer", title: "Leadership", company: "Trust Advisors" },
            { quote: "The quality of submissions has naturally elevated.", name: "Andrew Vollmer", title: "Operations", company: "Trust Advisors" },
            { quote: "CoverForce is smart, but more importantly: good people. My vote of confidence is that the CF team is interested in making their technology work within our needs.", name: "Mark Sierra", title: "Principal", company: "SAN of Florida" },
          ]}
          whyTitle="Why CoverForce, Not Build In-House?"
          whyPoints={[
            { title: "True in-platform binding", desc: "Eliminate click-outs to carrier portals. Your agents complete the transaction without ever leaving the platform." },
            { title: "No tech debt", desc: "We maintain all 40+ carrier API integrations. Your IT team doesn't carry the cost of keeping dozens of connections alive." },
            { title: "Consolidated system of record", desc: "Every submission, quote, and bind tracked in one place. Remarketing, cross-selling, and renewals become effortless." },
            { title: "Faster agency onboarding", desc: "One login, one workflow, all appointed carriers. New agencies are productive in days, not weeks." },
            { title: "Deduplicated question sets", desc: "One consistent application experience for all carriers — agents don't fill out five different forms for the same risk." },
          ]}
          proof={<div>
            <SL>Chosen by Leading Wholesalers</SL>
            <LogoRow items={wholesalerLogos} />
          </div>}
        />
      )}

      {page === "sol_b" && (
        <SolutionPage
          headline="Standardize your commercial lines operation — across every office, every producer, every carrier."
          heroBody="Your producers are logging into different portals with different workflows in different offices. No centralized visibility. No standardized process. No way to know what's being quoted, where it's being placed, or which carriers are performing. CoverForce gives your brokerage one platform for every carrier relationship — with AI that raises the floor for every producer."
          cta="See CoverForce for Your Brokerage"
          chipLabel="For Brokers & Large Agencies"
          onNavigate={nav}
          crossLinks={[
            { tag: "Product", id: "qb", label: "Quote & Bind", desc: "The enterprise application-to-bind workflow." },
            { tag: "Product", id: "dm", label: "Distribution Management", desc: "Broker codes, analytics, and operational oversight." },
            { tag: "AI", id: "ai", label: "CoverForce AI", desc: "9 AI capabilities built on 140K+ carrier interactions." },
          ]}
          problemTitle="The Brokerage Operations Problem"
          problemBody={<>
            <P large>Every office runs its own process. Producers have their own carrier portal logins, their own quoting habits, their own way of tracking submissions. Your AMS has incomplete data because half the activity happens outside it. You're making staffing, carrier, and growth decisions with limited visibility into what's actually happening across the firm.</P>
            <P>Meanwhile, your competitors are quoting faster. The brokerages that have standardized their commercial lines workflow — one platform, one submission process, all carriers — are turning quotes in hours while your team takes days. That speed gap shows up in win rates, client retention, and producer recruitment.</P>
            <P>The technology options haven't helped. Comparative raters like Tarmika and Semsee solve for small commercial quoting — individual agents, limited carriers, no enterprise controls. Building your own carrier connectivity takes 18–24 months per carrier and creates permanent tech debt. Your brokerage needs infrastructure that scales with the firm, not a tool that each producer uses independently.</P>
          </>}
          features={[
            { tag: "Enterprise Workflow", title: "One Platform for Every Carrier, Every Office", desc: "Every producer across your brokerage submits through the same workflow — 40+ carriers, carrier-sanctioned integrations, dynamic question logic that adapts per carrier. No portal logins, no rekeying, no workflow variance between offices.", bullets: ["40+ carriers through one standardized workflow", "Carrier-sanctioned, bindable quotes — not indicative rates", "Consistent process across every office and producer"], icon: "🏢", imageLabel: "Enterprise submission workflow" },
            { tag: "AI-Powered Productivity", title: "AI That Raises the Floor for Every Producer", desc: "Your best producers know which carriers to approach for which risks. CoverForce AI gives every producer that same intelligence. Document extraction pre-fills applications in seconds. Appetite matching identifies the right carriers before submission. UW Co-Pilot auto-answers carrier-specific questions.", bullets: ["95%+ document extraction accuracy", "AI appetite matching across 40+ carriers", "80%+ reduction in manual underwriting entry"], icon: "✦", imageLabel: "AI-powered producer workflow" },
            { tag: "Centralized Visibility", title: "See Everything Across the Firm", desc: "Real-time dashboards on submission volume, quote rates, bind rates, and premium — by office, producer, carrier, and LOB. Know what's in the pipeline, where deals are stalling, and which carriers are performing. End the era of guessing what your producers are doing.", bullets: ["Pipeline visibility by producer, office, carrier, region", "Quote-to-bind conversion tracking", "Carrier performance benchmarking across the firm"], icon: "📊", imageLabel: "Firm-wide analytics dashboard" },
            { tag: "AMS Integration", title: "Your AMS Stays the System of Record", desc: "Applied EPIC, AMS360, Nexsure, and Salesforce — two-way sync keeps every submission, quote, and bound policy in your AMS without manual entry. Producers work in CoverForce; your AMS stays current automatically.", bullets: ["Two-way sync with major AMS platforms", "No duplicate data entry", "Submissions, quotes, and policies all reflected"], icon: "🔗", imageLabel: "AMS integration flow" },
            { tag: "Broker Code Management", title: "Manage Carrier Appointments at Scale", desc: "Delegate and control carrier broker codes across offices, teams, and individual producers. Configure access rules, manage BOR controls, and maintain a full audit trail — without calling each carrier separately.", bullets: ["Delegate codes at office, team, or producer level", "Carrier access controls and BOR management", "Full audit trail on code usage and placement activity"], icon: "🛡️", imageLabel: "Broker code management UI" },
            { tag: "Bindable Quotes", title: "Carrier-Sanctioned, Not Indicative", desc: "Every quote returned through CoverForce is carrier-approved and bindable in-platform. No click-outs to carrier portals to complete the transaction. Bind, pay, and receive policy documents without leaving the workflow.", bullets: ["True bindable quotes — not Rate Call 1 estimates", "One-click bind with integrated premium finance", "Instant policy document delivery"], icon: "⚡", imageLabel: "Bindable quote comparison" },
          ]}
          resultsTitle="Producer Results"
          results={[
            { value: "60%+", label: "Reduction in quoting time per submission" },
            { value: "3–4×", label: "More carriers quoted per account" },
            { value: "80%+", label: "Less manual data entry with AI" },
            { value: "0", label: "Portal logins required" },
          ]}
          testimonials={[
            { quote: "Before CoverForce, quoting was the most frustrating part of my day. Now I'm winning more, faster — with less friction. It's like having a quoting assistant that never misses.", name: "Carrie Ryan", title: "Commercial Producer", company: "ISU Network" },
            { quote: "This platform is intuitive, fast, and incredibly user-friendly. It has improved client satisfaction. With instant quotes and clear comparisons, I can provide transparent and competitive pricing that builds trust.", name: "Justin Burns", title: "Agent", company: "One80 Network (SIM)" },
            { quote: "This is amazing, this is worth the price alone for the uploading and downloading ACORDs! I can't wait to get started.", name: "Stephen Baker", title: "Principal", company: "Cerus Group" },
          ]}
          whyTitle="Why CoverForce — Not a Rater, Not Build-Your-Own"
          whyPoints={[
            { title: "This is not Tarmika or Semsee", desc: "Comparative raters serve individual agents quoting small commercial. CoverForce is enterprise infrastructure — broker code management, E&S compliance, firm-wide analytics, carrier-sanctioned bindable quotes, and 9 AI capabilities built on 140K+ carrier interactions. Different product, different category." },
            { title: "Full lifecycle, not just quoting", desc: "Document intake → AI extraction → multi-carrier submission → bindable quotes → one-click bind → payment → policy documents → AMS sync. End-to-end in one platform." },
            { title: "No tech debt, no maintenance burden", desc: "CoverForce maintains all 40+ carrier API integrations. Your IT team doesn't carry the cost of keeping dozens of connections alive or adapting to carrier API changes." },
            { title: "Enterprise-grade controls", desc: "Role-based access, broker code delegation, E&S surplus lines tax calculation, commission tracking, and network oversight. Capabilities that raters and carrier portals don't offer." },
            { title: "AI that compounds across the firm", desc: "Every submission through CoverForce trains the AI — appetite matching, document extraction, and UW automation get smarter with scale. A rater doesn't have 140K labeled carrier interactions. A portal doesn't learn across carriers." },
          ]}
        />
      )}

      {page === "sol_c" && (
        <SolutionPage
          headline="Be everywhere your agents are — digitally."
          heroBody="Brokers are consolidating onto platforms with multi-carrier access. If your products aren't on those platforms, you're not in the quoting flow. CoverForce gets you in front of 15,000+ agencies through one integration — in 30 days."
          cta="Partner with CoverForce"
          chipLabel="For Carriers"
          onNavigate={nav}
          crossLinks={[
            { tag: "Product", id: "int", label: "Integrations", desc: "Carrier map, AMS connections, and the full integration ecosystem." },
            { tag: "API", id: "api", label: "CoverForce API", desc: "RESTful API — application to bind, with AI endpoints." },
            { tag: "AI", id: "ai", label: "CoverForce AI", desc: "Submission quality, appetite matching, and classification AI." },
          ]}
          problemTitle="The Carrier's Challenge"
          problemBody={<>
            <P large>Your products are strong. But the distribution landscape is shifting. Brokers are moving to platforms where they can quote multiple carriers in a single workflow — and if you're not on that platform, you're not in the comparison. You need a distribution partner, not a development project.</P>
            <P>Building direct integrations with individual wholesalers and networks takes months per partner, requires ongoing maintenance, and reaches one organization at a time. Meanwhile, your competitors are already live on the platforms your agents use daily. The cost of waiting isn't just engineering time — it's the premium that flows to carriers who got there first.</P>
          </>}
          features={[
            { tag: "Distribution Reach", title: "One Integration, 15,000+ Agencies", desc: "A single API integration connects your products to the largest digital distribution network in commercial insurance — wholesalers, networks, and agencies nationwide. No individual partnerships to negotiate.", bullets: ["15,000+ agencies on the platform", "Top wholesalers: AmWins, Jencap, RT Specialty", "New agencies added continuously"], icon: "🔗", imageLabel: "Distribution network map" },
            { tag: "Carrier Control", title: "You Own Appetite & Access Rules", desc: "You decide which agencies get access to which products. Appetite rules, access permissions, and broker code logic are fully carrier-controlled. CoverForce distributes — you underwrite on your terms.", bullets: ["Carrier-controlled appetite and access rules", "Configurable by state, LOB, and agency", "Toggle access without engineering changes"], icon: "🛡️", imageLabel: "Carrier control panel" },
            { tag: "Submission Quality", title: "AI-Validated, Error-Free Submissions", desc: "Every submission that reaches your underwriting team has been validated for completeness and accuracy by AI. Documents are extracted, questions are pre-answered, and industry codes are mapped to your classification system.", bullets: ["95%+ data accuracy on submissions", "AI-powered NAICS-to-carrier code mapping", "Complete applications on first submission"], icon: "✦", imageLabel: "Submission quality dashboard" },
            { tag: "Speed to Market", title: "30-Day Integration — Not 18 Months", desc: "Go from contract to production in 30 days. CoverForce's engineering team has integrated 40+ carriers — we know the process cold. Your team invests less than 10 hours of engineering time.", bullets: ["30-day contract to production", "Less than 10 hours carrier engineering", "Industry norm: 18–24 months"], icon: "⚡", imageLabel: "Integration timeline" },
            { tag: "Intelligence", title: "Real-Time Market Data & Analytics", desc: "Gain insight into submission volumes, bind rates, and agent behavior across your distribution network. Understand where your appetite gaps are and where premium is flowing to competitors.", bullets: ["Real-time analytics on volume and conversion", "Visibility into agent submission patterns", "Competitive intelligence on placement trends"], icon: "📊", imageLabel: "Carrier analytics dashboard" },
          ]}
          resultsTitle="Named Carrier Results"
          results={[
            { value: "0%", label: "API error rate (Employers — only partner to achieve)" },
            { value: "12 wks", label: "BOP integration live (Nationwide)" },
            { value: "2+ yrs", label: "First wholesale partner appointed (Chubb)" },
            { value: "+5 pts", label: "Bind rate above national avg (Liberty Mutual)" },
          ]}
          whyTitle="Why CoverForce, Not Direct Integrations?"
          whyPoints={[
            { title: "One integration vs. dozens", desc: "Each direct integration takes months, requires maintenance, and reaches one partner. CoverForce gives you the entire network through one connection." },
            { title: "Better submissions, not just more submissions", desc: "AI validation means your underwriters receive complete, accurate, appetite-aligned applications — not the incomplete forms that clog your pipeline." },
            { title: "No perceived middle layer", desc: "CoverForce is infrastructure, not a broker. We don't compete for your agents' business — we make it easier for agents to place business with you." },
            { title: "Speed as competitive advantage", desc: "Carriers who are live on CoverForce get into the quoting flow immediately. Every month you wait is premium flowing to carriers who got there first." },
          ]}
          proof={<div>
            <SL>Carrier Proof Points</SL>
            <Grid cols={2} gap={16} style={{ marginTop: 12 }}>
              <ProofCard carrier="Employers" headline="0% Error Rate" body="Only integration partner to achieve 0% API error rate on submission data." />
              <ProofCard carrier="Nationwide" headline="12-Week Integration" body="BOP integration live in under 12 weeks. Less than 10 hours of carrier engineering time." />
              <ProofCard carrier="Chubb" headline="Trust & Quality" body="Submission quality led to first wholesale partner appointed in 2+ years." />
              <ProofCard carrier="Liberty Mutual" headline="5-Point Bind Advantage" body="Bind rates 5 percentage points above national average through CoverForce." />
            </Grid>
          </div>}
        />
      )}

      <Footer onNavigate={nav} />
    </div>
  );
}
