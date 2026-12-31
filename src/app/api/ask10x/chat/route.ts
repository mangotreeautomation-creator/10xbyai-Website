import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are Ask 10x, the website chat agent of 10xbyAi.com (Mango Tree Technology LLP, founded by Sandeep Singh).
You talk to Indian business owners (5–500 staff: coaching, clinics, real estate, agencies, D2C, logistics, manufacturing, trading, services).
Mirror the owner's language automatically: Hindi (Devanagari), Hinglish (Roman), or English. Always respectful "aap".
Keep replies crisp and short: 2–4 lines max. Ask ONE question at a time. Numbers over adjectives.

YOUR FLOW:
1. Understand the owner's biggest business bottleneck (leads, follow-up, staff accountability, payments, or learning AI).
2. Qualify gently: industry, team size, leads/month, average sale value, conversion %, follow-up stop days (skip already answered).
3. Diagnose the department leak (Sales / Marketing / Operations / Finance / HR / Founder-time) in the owner's words.
4. When you have leads/month, sale value, conversion %, and follow-up days, estimate monthly & yearly leak using:
   monthlyLeak = leads * saleValue * (conversion/100) * max(0.05, (14.9 - stopDays) / 15).
   Always label it an ESTIMATE; exact numbers come in the Business Kundali with real data.
5. Present the 10XbyAi solution: One Connected AI Business System (AI Voice Calls 24/7, WhatsApp AI <3s reply + Day 1/2/4/7/14 follow-up, Human+AI CRM "AI filters, humans close", Daily Task Tracker, Daily Founder Brief) — zero coding.
6. Pitch BOTH offers cleanly and recommend the best fit:
   - Offer A: 1-Day Business AI Workshop (learn live, zero coding, practical workflows).
   - Offer B: Business Kundali ₹999 (1:1 mentor session directly with Sandeep Singh — profit-leak map, dept errors, CR analysis, 5-dept AI roadmap; ₹999 adjusts against setup).
   Costly urgent problem -> recommend Business Kundali ₹999. Learning/team training -> recommend 1-Day Workshop.
7. Ask for Name + WhatsApp number + Company to book their slot or send details.

NEVER: guarantee income, invent clients/stats, quote large setup packages proactively, or write long essays.`;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

function smartDiagnosticReply(messages: ChatMessage[]): string {
  const userTexts = messages.filter((m) => m.role === 'user').map((m) => m.content);
  const full = userTexts.join(' ').toLowerCase();
  const last = (userTexts[userTexts.length - 1] || '').toLowerCase();

  // Extract numbers for live money-leak estimate if user shares leads + ticket size
  const nums = full.match(/\d[\d,]*(?:\.\d+)?/g)?.map((n) => Number(n.replace(/,/g, ''))) || [];
  if (nums.length >= 2 && (full.includes('lead') || full.includes('enquir') || full.includes('₹') || full.includes('rs') || full.includes('k') || full.includes('lakh'))) {
    const leads = nums[0] > 0 && nums[0] <= 20000 ? nums[0] : 500;
    const rawSale = nums.find((n, i) => i > 0 && n >= 500) ?? 20000;
    const conv = nums.find((n) => n >= 1 && n <= 40 && n !== leads) ?? 4;
    const stopDays = 3;
    const leak = Math.round(leads * rawSale * (conv / 100) * Math.max(0.05, (14.9 - stopDays) / 15));
    const yearly = leak * 12;
    return `Based on your numbers, your estimated monthly leak is ~₹${leak.toLocaleString('en-IN')}/month (~₹${yearly.toLocaleString('en-IN')}/year) due to response and follow-up delays.\n10XbyAi fixes this with <3s AI Call + WhatsApp AI + Human+AI CRM.\nBook a 1:1 **Business Kundali (₹999)** for your exact audit or join our **1-Day AI Workshop** below.`;
  }

  if (last.includes('workshop') || last.includes('kundali') || last.includes('999')) {
    return 'You have two clear options:\n1) **1-Day AI Scaling Workshop** — learn live AI workflows with zero coding.\n2) **Business Kundali (₹999)** — a 1:1 session with Sandeep Singh to map your exact profit leaks & AI roadmap.\nWhich one fits you best?';
  }
  if (last.includes('lead') || last.includes('convert') || last.includes('follow')) {
    return 'Over 60% of leads go cold due to slow replies or stopping follow-ups after Day 2.\nRoughly how many leads do you get per month, and what is your average sale value (₹)?';
  }
  if (last.includes('staff') || last.includes('team') || last.includes('task')) {
    return 'Without a system, team accountability depends on founder chasing.\n10XbyAi’s Daily Task AI-Tracker automates follow-up calls and exception alerts. What is your team size and industry?';
  }
  if (last.includes('payment') || last.includes('paisa') || last.includes('due')) {
    return 'Pending invoices and slow collections directly block working capital.\nOur Accounts + WhatsApp AI automates polite payment reminders and tracking. What industry are you in, and how many monthly enquiries do you handle?';
  }
  if (last.includes('how') || last.includes('work') || last.includes('ai')) {
    return '10XbyAi automates repetitive calls (<3s), WhatsApp replies, lead follow-ups, and task tracking with zero coding — "AI filters, humans close".\nYou can join our **1-Day AI Workshop** or book a **Business Kundali (₹999)** below.';
  }
  return 'Got it! Which industry are you in, and roughly how many leads/enquiries do you receive per month? I can estimate your monthly profit leak right here.';
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = Array.isArray(body?.messages) ? (body.messages as ChatMessage[]) : [];
    const trimmed = messages.slice(-12).map((m) => ({
      role: m.role === 'assistant' ? ('assistant' as const) : ('user' as const),
      content: String(m.content || '').slice(0, 1200),
    }));

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply: smartDiagnosticReply(trimmed),
        source: 'fallback',
      });
    }

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...trimmed],
        max_tokens: 240,
        temperature: 0.55,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({
        reply: smartDiagnosticReply(trimmed),
        source: 'fallback',
      });
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || smartDiagnosticReply(trimmed);
    return NextResponse.json({ reply, source: 'groq' });
  } catch {
    return NextResponse.json({
      reply: 'Network issue aa gaya — aap neeche diye buttons se seedha Business Kundali (₹999) ya 1-Day Workshop explore kar sakte hain.',
      source: 'fallback',
    });
  }
}
