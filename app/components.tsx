"use client";

import { useState } from "react";

/* ---------------------------------------------------------------------------
 * Sage — the friendly bot mascot. A rounded face on a gradient orb, topped
 * with a little leaf sprout to match the "mindful" theme. 🌿
 * ------------------------------------------------------------------------- */
export function BotAvatar({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className="avatar-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="botGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill="url(#botGrad)" />
      {/* leaf sprout */}
      <path
        d="M32 16 C 26 13, 22 7, 31 5 C 33 11, 37 13, 32 16 Z"
        fill="#bbf7d0"
      />
      <line x1="32" y1="22" x2="32" y2="16" stroke="#ecfdf5" strokeWidth="2" strokeLinecap="round" />
      {/* face plate */}
      <rect x="17" y="22" width="30" height="23" rx="11" fill="#ffffff" />
      {/* eyes */}
      <circle cx="27" cy="33" r="3.1" fill="#0f766e" />
      <circle cx="37" cy="33" r="3.1" fill="#0f766e" />
      {/* cheeks */}
      <circle cx="22.5" cy="37" r="2" fill="#5eead4" opacity="0.6" />
      <circle cx="41.5" cy="37" r="2" fill="#5eead4" opacity="0.6" />
      {/* smile */}
      <path
        d="M26 38 Q32 43 38 38"
        stroke="#0f766e"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* A clean user avatar — head + shoulders on a soft indigo orb. */
export function UserAvatar({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className="avatar-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="userGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill="url(#userGrad)" />
      <circle cx="32" cy="26" r="9.5" fill="#ffffff" />
      <path
        d="M16 51 C 18 39, 46 39, 48 51 C 48 54, 16 54, 16 51 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

/* GitHub mark. */
export function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.74.5 12.04c0 5.1 3.29 9.42 7.86 10.95.58.11.79-.25.79-.56 0-.27-.01-1.16-.02-2.1-3.2.7-3.88-1.37-3.88-1.37-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56A11.54 11.54 0 0 0 23.5 12.04C23.5 5.74 18.27.5 12 .5z" />
    </svg>
  );
}

/* Paper-plane send icon. */
export function SendIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3.4 20.4 L21 12 L3.4 3.6 L3.4 10 L15 12 L3.4 14 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ---------------------------------------------------------------------------
 * "How I Work" — a button that opens a modal with an animated diagram of the
 * request architecture (the journey of a single message, end to end).
 * ------------------------------------------------------------------------- */
interface Step {
  icon: string;
  title: string;
  desc: string;
  tag: string;
}

const STEPS: Step[] = [
  {
    icon: "🧑",
    title: "You",
    desc: "You type how you're feeling into the chat.",
    tag: "Your browser",
  },
  {
    icon: "🎨",
    title: "Next.js Frontend",
    desc: "This UI captures your message and sends it on — no API keys here.",
    tag: "React · Vercel",
  },
  {
    icon: "⚡",
    title: "FastAPI Backend",
    desc: "Wraps your message with my coaching personality and securely holds the API key.",
    tag: "Python · /api/chat",
  },
  {
    icon: "🧠",
    title: "OpenAI GPT-5",
    desc: "Reads everything and crafts a thoughtful, friendly reply.",
    tag: "The language model",
  },
  {
    icon: "💬",
    title: "Back to you",
    desc: "The reply travels back through the backend and lands in your chat.",
    tag: "Response",
  },
];

export function HowItWorks() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="how-pill" onClick={() => setOpen(true)}>
        <span className="how-spark">✨</span> How I work
      </button>

      {open && (
        <div
          className="modal-overlay"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              ×
            </button>

            <h2 className="modal-title">✨ How I Work</h2>
            <p className="modal-sub">
              Every message takes a quick, secure round-trip. Here&apos;s the
              journey:
            </p>

            <div className="flow">
              {STEPS.map((s, i) => (
                <div className="flow-item" key={i}>
                  <div
                    className="flow-step"
                    style={{ animationDelay: `${i * 0.09}s` }}
                  >
                    <div className="flow-icon">{s.icon}</div>
                    <div className="flow-text">
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                    </div>
                    <span className="flow-tag">{s.tag}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="flow-arrow" aria-hidden="true">
                      ↓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
