"use client";

import { useEffect, useRef, useState } from "react";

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
    "Hi, I'm your Mindful Coach. 🌱 Whatever's on your mind — stress, motivation, habits, or just a rough day — I'm here to listen. What would you like to talk about?",
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    setError(null);
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setLoading(true);

    // Reset the textarea height after sending.
    requestAnimationFrame(autoGrow);

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) {
        const detail = await res.json().catch(() => null);
        throw new Error(detail?.detail || `Request failed (${res.status})`);
      }

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply ?? "(no reply received)" },
      ]);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong. Please try again.";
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
      <div className="chat-card">
        <header className="chat-header">
          <div className="avatar">🌿</div>
          <div className="chat-title">
            <h1>Mindful Coach</h1>
            <p>Your supportive AI companion for stress, motivation &amp; habits</p>
          </div>
        </header>

        <div className="messages">
          {messages.map((m, i) => (
            <div key={i} className={`bubble-row ${m.role}`}>
              <div className={`bubble ${m.role}`}>{m.content}</div>
            </div>
          ))}

          {loading && (
            <div className="bubble-row assistant">
              <div className="bubble assistant typing" aria-label="Coach is typing">
                <span />
                <span />
                <span />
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
            placeholder="Type how you're feeling…  (Enter to send · Shift+Enter for a new line)"
            rows={1}
          />
          <button onClick={sendMessage} disabled={loading || !input.trim()}>
            {loading ? "…" : "Send"}
          </button>
        </div>
      </div>

      <footer className="footnote">
        Built for the AI Engineer Challenge · FastAPI + Next.js + OpenAI
      </footer>
    </main>
  );
}
