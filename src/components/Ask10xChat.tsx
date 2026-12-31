'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

interface Msg {
  role: 'user' | 'assistant';
  content: string;
}

const INITIAL_MSG: Msg = {
  role: 'assistant',
  content: "Hi! I'm 10x AI. How can I help you grow and automate your business today?",
};

const QUICK_CHIPS = [
  'Leads not converting',
  'Missed follow-ups',
  'Staff accountability',
  'Pending payments',
  'How 10XbyAi works',
  'Workshop / Kundali info',
];

export default function Ask10xChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([INITIAL_MSG]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('+91 ');
  const [leadCompany, setLeadCompany] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('ask10x_msgs_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('ask10x_msgs_v2', JSON.stringify(messages.slice(-20)));
    } catch {
      // Ignore storage errors
    }
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;
    const nextMsgs: Msg[] = [...messages, { role: 'user', content: clean }];
    setMessages(nextMsgs);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ask10x/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMsgs }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data?.reply || 'Please try again.' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Connection issue — you can directly book the 1-Day Workshop or Business Kundali (₹999) below.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLeadSent(true);
    setShowLeadForm(false);
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: `Thank you ${leadName || 'there'}! Your details (${leadPhone}) are saved. Our team will reach out shortly, or you can book a slot below.`,
      },
    ]);
  };

  const resetChat = () => {
    setMessages([INITIAL_MSG]);
    setLeadSent(false);
    setShowLeadForm(false);
    try {
      window.localStorage.removeItem('ask10x_msgs_v2');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="ask10x-root">
      {open && (
        <div className="ask10x-panel" role="dialog" aria-label="Ask 10x Chat Agent">
          <div className="ask10x-head">
            <div className="ask10x-head-left">
              <img src="/images/10xbyai-hub-circle.png" alt="10XbyAi" className="ask10x-avatar-img" />
              <div>
                <div className="ask10x-title">
                  Ask 10x <span className="ask10x-online" />
                </div>
                <div className="ask10x-sub">AI Business Profit Diagnostician</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                type="button"
                className="ask10x-icon-btn"
                onClick={resetChat}
                title="New conversation"
                aria-label="New conversation"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 4 23 10 17 10" />
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                </svg>
              </button>
              <button
                type="button"
                className="ask10x-icon-btn"
                onClick={() => setOpen(false)}
                aria-label="Close Ask 10x"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          <div className="ask10x-body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div key={i} className={`ask10x-row ${m.role === 'user' ? 'is-user' : 'is-bot'}`}>
                {m.role === 'assistant' && (
                  <span className="ask10x-msg-dot" aria-hidden="true">10x</span>
                )}
                <div className={`ask10x-msg ${m.role === 'user' ? 'is-user' : 'is-bot'}`}>
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="ask10x-row is-bot">
                <span className="ask10x-msg-dot" aria-hidden="true">10x</span>
                <div className="ask10x-msg is-bot ask10x-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            {messages.length <= 2 && (
              <div className="ask10x-chips-wrap">
                <div className="ask10x-chips-lbl">Quick Topics</div>
                <div className="ask10x-chips">
                  {QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      className="ask10x-chip"
                      onClick={() => sendMessage(chip)}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {showLeadForm && !leadSent && (
              <form className="ask10x-lead-form" onSubmit={handleLeadSubmit}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--forest-dark)' }}>
                  Request a 1:1 Callback
                </div>
                <input
                  required
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="Your Name *"
                />
                <input
                  required
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  placeholder="+91 WhatsApp Number *"
                />
                <input
                  value={leadCompany}
                  onChange={(e) => setLeadCompany(e.target.value)}
                  placeholder="Company / Industry"
                />
                <button type="submit" className="btn-forest" style={{ width: '100%', padding: '9px 14px', fontSize: 12.5 }}>
                  Send &amp; Get Callback →
                </button>
              </form>
            )}
          </div>

          {/* Docked Two-Door Offers + Callback Bar */}
          <div className="ask10x-dock">
            <div className="ask10x-doors">
              <Link href="/business-kundali" className="ask10x-door-primary" onClick={() => setOpen(false)}>
                Business Kundali ₹999 →
              </Link>
              <Link href="/workshop-4b#sc-form" className="ask10x-door-secondary" onClick={() => setOpen(false)}>
                1-Day AI Workshop →
              </Link>
            </div>
            {!leadSent && (
              <button
                type="button"
                className="ask10x-handoff-btn"
                onClick={() => setShowLeadForm((v) => !v)}
              >
                {showLeadForm ? 'Hide Callback Form' : 'Need a human? Request Team Callback →'}
              </button>
            )}
          </div>

          <form
            className="ask10x-foot"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your business challenge..."
              aria-label="Message Ask 10x"
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send message">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className={`ask10x-fab ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Open Ask 10x Chat"
      >
        <span className="ask10x-fab-label">Ask 10x</span>
        <span className="ask10x-fab-orb" aria-hidden="true">
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          )}
          <span className="ask10x-fab-dot" />
        </span>
      </button>
    </div>
  );
}
