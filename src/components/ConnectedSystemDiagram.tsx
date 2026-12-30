import Link from 'next/link';

const LEFT_NODES = [
  {
    title: 'AI Voice Calls',
    sub: '24/7 inbound & follow-up',
    color: '#1e3a2f',
    bg: '#e6f0ec',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    title: 'WhatsApp AI',
    sub: 'Instant replies · 98% opens',
    color: '#15803d',
    bg: '#dcfce7',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    title: 'Meta & Google Leads',
    sub: 'Ads, forms & high-intent clicks',
    color: '#b45309',
    bg: '#fef3c7',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: 'Email & Payment Sync',
    sub: 'Enquiries & failed payments',
    color: '#0f766e',
    bg: '#ccfbf1',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

const RIGHT_NODES = [
  {
    title: 'AI Lead Management',
    sub: 'Qualify, score & auto follow-up',
    color: '#1e3a2f',
    bg: '#e6f0ec',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
      </svg>
    ),
  },
  {
    title: 'Daily Task Tracker',
    sub: 'Attendance & manager alerts',
    color: '#15803d',
    bg: '#dcfce7',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Human + AI CRM',
    sub: 'AI filters · your team closes',
    color: '#b45309',
    bg: '#fef3c7',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Daily Founder Brief',
    sub: 'Live profit leaks & ERP sync',
    color: '#0f766e',
    bg: '#ccfbf1',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
];

const LEFT_PATHS = [
  { d: 'M 0 46 C 55 46, 55 184, 110 184', color: '#1e3a2f', dur: '2.1s' },
  { d: 'M 0 138 C 55 138, 55 184, 110 184', color: '#16a34a', dur: '1.8s' },
  { d: 'M 0 230 C 55 230, 55 184, 110 184', color: '#d97706', dur: '2.3s' },
  { d: 'M 0 322 C 55 322, 55 184, 110 184', color: '#0d9488', dur: '2.0s' },
];

const RIGHT_PATHS = [
  { d: 'M 0 184 C 55 184, 55 46, 110 46', color: '#1e3a2f', dur: '1.9s' },
  { d: 'M 0 184 C 55 184, 55 138, 110 138', color: '#16a34a', dur: '2.2s' },
  { d: 'M 0 184 C 55 184, 55 230, 110 230', color: '#d97706', dur: '1.8s' },
  { d: 'M 0 184 C 55 184, 55 322, 110 322', color: '#0d9488', dur: '2.1s' },
];

const FLOW_STAGES = ['Capture', 'Qualify', 'Engage', 'Execute', 'Report', 'Improve'];
const OUTCOMES = ['Less repetitive work', 'Faster response', 'Better lead quality', 'Real-time accountability', 'More profitable growth'];

export default function ConnectedSystemDiagram() {
  return (
    <section className="section section-cream neural-section">
      <div className="container">
        <div className="section-head" style={{ maxWidth: 820 }}>
          <span className="eyebrow">Business Kundli → 5-Dept AI System</span>
          <h2 className="section-title">One Connected AI Business System</h2>
          <p className="section-sub">
            Every call, message, lead, task, and ERP update routes live through one central AI brain — zero coding required.
          </p>
        </div>

        {/* Neural Hub Diagram (Matches Reference Curved Dashed SVG + Glowing Traveling Pulses) */}
        <div className="neural-board">
          {/* Left Input Nodes */}
          <div className="neural-col">
            {LEFT_NODES.map((n) => (
              <div key={n.title} className="neural-node">
                <div className="neural-icon" style={{ background: n.bg, color: n.color }}>
                  {n.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="neural-node-title">{n.title}</div>
                  <div className="neural-node-sub">{n.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Left Curved SVG Wires */}
          <svg className="neural-svg" viewBox="0 0 110 368" preserveAspectRatio="none" aria-hidden="true">
            {LEFT_PATHS.map((p, i) => (
              <g key={i}>
                <path d={p.d} fill="none" stroke={p.color} strokeWidth="2.2" strokeDasharray="6 6" strokeOpacity="0.45" />
                <circle r="4.5" fill={p.color}>
                  <animateMotion dur={p.dur} repeatCount="indefinite" path={p.d} />
                </circle>
                <circle r="9" fill={p.color} opacity="0.22">
                  <animateMotion dur={p.dur} repeatCount="indefinite" path={p.d} />
                </circle>
              </g>
            ))}
          </svg>

          {/* Central 10XBYAI Brain Hub */}
          <div className="neural-hub">
            <div className="neural-hub-ring">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#152720" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 2 5.24A4 4 0 0 1 16 20H8a4 4 0 0 1-2-7.76A3 3 0 0 1 8 7V6a4 4 0 0 1 4-4z" />
                <circle cx="12" cy="12" r="2.2" fill="#152720" />
              </svg>
            </div>
            <div className="neural-hub-title">10XBYAI BRAIN</div>
            <div className="neural-hub-sub">Business Kundli Routing Engine</div>
            <div className="neural-hub-pill">
              <span className="neural-live-dot" />
              &lt;3s LIVE
            </div>
            <div className="neural-hub-meta">32+ ready AI workflows</div>
          </div>

          {/* Right Curved SVG Wires */}
          <svg className="neural-svg" viewBox="0 0 110 368" preserveAspectRatio="none" aria-hidden="true">
            {RIGHT_PATHS.map((p, i) => (
              <g key={i}>
                <path d={p.d} fill="none" stroke={p.color} strokeWidth="2.2" strokeDasharray="6 6" strokeOpacity="0.45" />
                <circle r="4.5" fill={p.color}>
                  <animateMotion dur={p.dur} repeatCount="indefinite" path={p.d} />
                </circle>
                <circle r="9" fill={p.color} opacity="0.22">
                  <animateMotion dur={p.dur} repeatCount="indefinite" path={p.d} />
                </circle>
              </g>
            ))}
          </svg>

          {/* Right Output Engine Nodes */}
          <div className="neural-col">
            {RIGHT_NODES.map((n) => (
              <div key={n.title} className="neural-node">
                <div className="neural-icon" style={{ background: n.bg, color: n.color }}>
                  {n.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="neural-node-title">{n.title}</div>
                  <div className="neural-node-sub">{n.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 6-Stage Flow Bar */}
        <div className="stage-flow-row">
          {FLOW_STAGES.map((st, idx) => (
            <div key={st} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span className="stage-pill">{st}</span>
              {idx < FLOW_STAGES.length - 1 && <span className="stage-arrow" aria-hidden="true">→</span>}
            </div>
          ))}
        </div>

        {/* 5 Outcomes Strip */}
        <div
          style={{
            background: '#ffffff',
            border: '1px solid #e2decf',
            borderRadius: 14,
            padding: '18px 22px',
            marginTop: 22,
            display: 'flex',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          {OUTCOMES.map((o) => (
            <div key={o} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 700, color: '#152720' }}>
              <span style={{ width: 22, height: 22, borderRadius: 99, background: '#1e3a2f', color: '#ffffff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800 }}>
                ✓
              </span>
              <span>{o}</span>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 28 }}>
          <Link href="/roadmap-5dept" className="btn-forest" style={{ padding: '14px 32px', fontSize: 14.5 }}>
            Explore Full 5-Dept Blueprint →
          </Link>
        </div>
      </div>
    </section>
  );
}
