"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  BotAvatar,
  UserAvatar,
  SendIcon,
  HowItWorks,
  GithubIcon,
} from "./components";

type Role = "user" | "assistant";

interface Message {
  role: Role;
  content: string;
}

// Where the FastAPI backend lives.
// - Local dev: set NEXT_PUBLIC_API_BASE=http://localhost:8000 in .env.local
// - Production (Vercel): leave it unset -> "" -> same-origin "/api/chat"
const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "";

const GREETING: Message = {
  role: "assistant",
  content:
    "Hey there, I'm Sage 🌿 — your mindful coach. Rough day, big goal, tangled thoughts, or just need a pep talk? Pull up a chair. What's on your mind?",
};

// Starter "intents" — clickable suggestions shown before the first message,
// so anyone can jump in with a single tap.
const SUGGESTIONS = [
  { emoji: "😮‍💨", label: "Stressed about work", text: "I'm feeling really stressed about work lately." },
  { emoji: "🎯", label: "Build a better habit", text: "Help me build a habit that actually sticks." },
  { emoji: "🚀", label: "I need motivation", text: "I'm low on motivation today — can you help?" },
  { emoji: "🧘", label: "Help me calm down", text: "I feel anxious right now. Can you help me calm down?" },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showEmail, setShowEmail] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Keep the latest message in view.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Let the input box grow to fit what the user types (up to a cap).
  function autoGrow() {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`;
  }

  async function sendMessage(textArg?: string) {
    const text = (textArg ?? input).trim();
    if (!text || loading) return;

    setError(null);
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setLoading(true);
    requestAnimationFrame(autoGrow); // reset textarea height after sending

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok || !res.body) {
        const detail = await res.json().catch(() => null);
        throw new Error(detail?.detail || `Request failed (${res.status})`);
      }

      // Stream the reply token-by-token and grow the assistant bubble live.
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      let started = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });

        if (!started) {
          started = true;
          setLoading(false); // hide the "thinking" indicator on first token
          setMessages((prev) => [...prev, { role: "assistant", content: acc }]);
        } else {
          setMessages((prev) => {
            const copy = [...prev];
            copy[copy.length - 1] = { role: "assistant", content: acc };
            return copy;
          });
        }
      }

      if (!started) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "(no reply received)" },
        ]);
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    // Enter sends; Shift+Enter makes a new line.
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <main className="page">
      {/* animated aurora background blobs */}
      <div className="aurora" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>

      <div className="chat-card">
        <header className="chat-header">
          <div className="header-avatar">
            <BotAvatar size={46} />
            <span className="status-dot" />
          </div>
          <div className="chat-title">
            <h1>Sage</h1>
            <p>Your funny, friendly mindful coach 🌿</p>
          </div>
          <span className="online-pill">● Online</span>
        </header>

        <div className="messages">
          {messages.map((m, i) => (
            <div key={i} className={`bubble-row ${m.role}`}>
              <div className="msg-avatar">
                {m.role === "assistant" ? (
                  <BotAvatar size={34} />
                ) : (
                  <UserAvatar size={34} />
                )}
              </div>
              <div className={`bubble ${m.role}`}>
                {m.role === "assistant" ? (
                  <div className="markdown">
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  </div>
                ) : (
                  m.content
                )}
              </div>
            </div>
          ))}

          {messages.length === 1 && !loading && (
            <div className="suggestions">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s.text}
                  className="chip"
                  onClick={() => sendMessage(s.text)}
                >
                  <span aria-hidden="true">{s.emoji}</span> {s.label}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="bubble-row assistant">
              <div className="msg-avatar thinking-avatar">
                <BotAvatar size={34} />
              </div>
              <div
                className="bubble assistant thinking-bubble"
                aria-label="Sage is thinking"
              >
                <span className="thinking-text">Sage is thinking</span>
                <span className="typing">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {error && <div className="error">⚠️ {error}</div>}

        <div className="composer">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              autoGrow();
            }}
            onKeyDown={handleKeyDown}
            placeholder="Tell Sage what's on your mind…  (Enter to send · Shift+Enter for a new line)"
            rows={1}
          />
          <button
            className="send-btn"
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            aria-label="Send message"
          >
            <SendIcon size={20} />
          </button>
        </div>
      </div>

      <div className="footer-bar">
        <HowItWorks />
        <a
          className="footer-link"
          href="https://github.com/faris-alanazi-work/The-AI-Engineer-Challenge"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GithubIcon size={16} /> GitHub
        </a>
        <button
          className="footer-link"
          onClick={() => setShowEmail((v) => !v)}
          title="Click to show contact email"
        >
          Built by&nbsp;<strong>Faris Alanazi</strong>
        </button>
        {showEmail && (
          <a className="built-email" href="mailto:f.alanazi@accenture.com">
            ✉️ f.alanazi@accenture.com
          </a>
        )}
      </div>
    </main>
  );
}
