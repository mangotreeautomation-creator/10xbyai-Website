import Link from 'next/link';

const LEFT_NODES = [
  {
    title: 'AI Voice Calls',
    sub: '24/7 inbound & follow-up',
    color: '#4f46e5',
    bg: '#f5f3ff',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" fill="#4f46e5" />
        <path d="M15 3a6 6 0 0 1 6 6M15 7a2 2 0 0 1 2 2" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'WhatsApp AI',
    sub: 'Instant replies · 98% opens',
    color: '#25D366',
    bg: '#ecfdf5',
    icon: (
      <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
        <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.55 1.74 6.53L3 29l6.65-1.74A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z" fill="#25D366" />
        <path d="M22.5 19.2c-.35-.17-2.06-1.02-2.38-1.13-.32-.12-.55-.17-.78.17-.23.35-.9 1.13-1.1 1.36-.2.23-.41.26-.76.09-.35-.17-1.47-.54-2.8-1.72-1.03-.92-1.73-2.06-1.93-2.41-.2-.35-.02-.54.15-.71.16-.16.35-.41.52-.61.17-.2.23-.35.35-.58.12-.23.06-.44-.03-.61-.09-.17-.78-1.88-1.07-2.58-.28-.68-.57-.59-.78-.6h-.67c-.23 0-.61.09-.93.44-.32.35-1.22 1.19-1.22 2.9s1.25 3.36 1.42 3.59c.17.23 2.46 3.76 5.96 5.27.83.36 1.48.57 1.99.73.84.27 1.6.23 2.2.14.67-.1 2.06-.84 2.35-1.65.29-.81.29-1.51.2-1.65-.08-.15-.31-.23-.66-.4z" fill="#ffffff" />
      </svg>
    ),
  },
  {
    title: 'Meta & Google Leads',
    sub: 'Ads, forms & high-intent clicks',
    color: '#0668E1',
    bg: '#eff6ff',
    icon: (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
        {/* Official Meta Infinity Symbol */}
        <svg width="20" height="14" viewBox="0 0 36 22" fill="none">
          <path d="M5.6 18.2C3 18.2 1.5 16 1.5 12.9C1.5 7.4 5.5 2.5 9.8 2.5C12.7 2.5 14.9 4.5 17.5 8.8L18.5 10.4L20.1 7.8C22.4 4.1 24.4 2.5 27.1 2.5C31.3 2.5 34.5 7.2 34.5 12.7C34.5 16 32.9 18.2 30.2 18.2C27.5 18.2 25.7 16.5 22.9 11.9L21.3 9.3L19.9 11.7C17 16.6 14.8 18.2 12 18.2H5.6Z" stroke="#0668E1" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {/* Official Multicolor Google G */}
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.83z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.11A12 12 0 0 0 12 24z" />
          <path fill="#FBBC05" d="M5.29 14.3A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.3V6.59H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.41l4.01-3.11z" />
          <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.59l4.01 3.11C6.23 6.86 8.88 4.75 12 4.75z" />
        </svg>
      </span>
    ),
  },
  {
    title: 'Gmail & Payment Sync',
    sub: 'Enquiries & failed payments',
    color: '#EA4335',
    bg: '#f5f3ff',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5v-11z" fill="#ffffff" stroke="#d1d5db" strokeWidth="1" />
        <path d="M2 7l10 7 10-7" stroke="#EA4335" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 7v10.5A2.5 2.5 0 0 0 4.5 20H5V9.5L2 7z" fill="#4285F4" />
        <path d="M22 7v10.5a2.5 2.5 0 0 1-2.5 2.5H19V9.5L22 7z" fill="#34A853" />
      </svg>
    ),
  },
];

const RIGHT_NODES = [
  {
    title: 'AI Lead Management',
    sub: 'Qualify, score & auto follow-up',
    color: '#4f46e5',
    bg: '#f5f3ff',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
      </svg>
    ),
  },
  {
    title: 'Daily Task Tracker',
    sub: 'Attendance & manager alerts',
    color: '#4338ca',
    bg: '#ecfdf5',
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
    color: '#6d28d9',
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
  { d: 'M 0 46 C 55 46, 55 184, 110 184', color: '#4f46e5', dur: '2.1s' },
  { d: 'M 0 138 C 55 138, 55 184, 110 184', color: '#4f46e5', dur: '1.8s' },
  { d: 'M 0 230 C 55 230, 55 184, 110 184', color: '#d97706', dur: '2.3s' },
  { d: 'M 0 322 C 55 322, 55 184, 110 184', color: '#0d9488', dur: '2.0s' },
];

const RIGHT_PATHS = [
  { d: 'M 0 184 C 55 184, 55 46, 110 46', color: '#4f46e5', dur: '1.9s' },
  { d: 'M 0 184 C 55 184, 55 138, 110 138', color: '#4f46e5', dur: '2.2s' },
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
          <span className="eyebrow">AI Business Automation → 5-Dept System</span>
          <h2 className="section-title">One Connected AI Business System</h2>
          <p className="section-sub connected-system-sub">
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

          {/* Left Curved SVG Wires (Desktop) */}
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

          {/* Mobile Vertical Converging Animated SVG Wires */}
          <svg className="neural-svg-mob" viewBox="0 0 320 48" preserveAspectRatio="none" aria-hidden="true">
            {[
              { d: 'M 40 0 C 40 24, 160 24, 160 48', c: '#4f46e5', dur: '1.8s' },
              { d: 'M 120 0 C 120 24, 160 24, 160 48', c: '#4f46e5', dur: '1.6s' },
              { d: 'M 200 0 C 200 24, 160 24, 160 48', c: '#d97706', dur: '2.0s' },
              { d: 'M 280 0 C 280 24, 160 24, 160 48', c: '#0d9488', dur: '1.7s' },
            ].map((p, i) => (
              <g key={i}>
                <path d={p.d} fill="none" stroke={p.c} strokeWidth="2" strokeDasharray="5 5" strokeOpacity="0.5" />
                <circle r="4" fill={p.c}>
                  <animateMotion dur={p.dur} repeatCount="indefinite" path={p.d} />
                </circle>
                <circle r="8" fill={p.c} opacity="0.22">
                  <animateMotion dur={p.dur} repeatCount="indefinite" path={p.d} />
                </circle>
              </g>
            ))}
          </svg>

          {/* Central 10XbyAi Hub */}
          <div className="neural-hub">
            <div className="neural-hub-ring">
              <img
                src="/images/10xbyai-hub-circle.png"
                alt="10XbyAi"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '999px', display: 'block' }}
              />
            </div>
            <div className="neural-hub-title">10XbyAi</div>
            <div className="neural-hub-sub">AI Business Automation</div>
            <div className="neural-hub-pill">
              <span className="neural-live-dot" />
              &lt;3s
            </div>
            <div className="neural-hub-meta">32+ ready AI workflows</div>
          </div>

          {/* Mobile Vertical Branching Animated SVG Wires */}
          <svg className="neural-svg-mob" viewBox="0 0 320 48" preserveAspectRatio="none" aria-hidden="true">
            {[
              { d: 'M 160 0 C 160 24, 40 24, 40 48', c: '#4f46e5', dur: '1.7s' },
              { d: 'M 160 0 C 160 24, 120 24, 120 48', c: '#4f46e5', dur: '1.9s' },
              { d: 'M 160 0 C 160 24, 200 24, 200 48', c: '#d97706', dur: '1.6s' },
              { d: 'M 160 0 C 160 24, 280 24, 280 48', c: '#0d9488', dur: '2.0s' },
            ].map((p, i) => (
              <g key={i}>
                <path d={p.d} fill="none" stroke={p.c} strokeWidth="2" strokeDasharray="5 5" strokeOpacity="0.5" />
                <circle r="4" fill={p.c}>
                  <animateMotion dur={p.dur} repeatCount="indefinite" path={p.d} />
                </circle>
                <circle r="8" fill={p.c} opacity="0.22">
                  <animateMotion dur={p.dur} repeatCount="indefinite" path={p.d} />
                </circle>
              </g>
            ))}
          </svg>

          {/* Right Curved SVG Wires (Desktop) */}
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
              <span className="stage-pill" style={{ '--stage-i': idx } as React.CSSProperties}>{st}</span>
              {idx < FLOW_STAGES.length - 1 && (
                <span className="stage-arrow" style={{ '--stage-i': idx } as React.CSSProperties} aria-hidden="true">→</span>
              )}
            </div>
          ))}
        </div>

        {/* 5 Outcomes Strip */}
        <div className="outcomes-strip">
          {OUTCOMES.map((o) => (
            <div key={o} className="outcome-item">
              <span style={{ width: 22, height: 22, borderRadius: 99, background: '#4f46e5', color: '#ffffff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, flexShrink: 0 }}>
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
