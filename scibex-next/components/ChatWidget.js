"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { getAssistantReply } from "@/lib/chatbot-replies.mjs";

const quickQuestions = [
  "What is SCIBEX?",
  "Explore the platform",
  "Show products",
];

function GuideMascot({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path d="M32 4v7" stroke="#55C7D4" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="4" r="3" fill="#A99CED" />
      <rect x="11" y="12" width="42" height="35" rx="14" fill="#DDF1F2" />
      <path d="M18 28c0-8 6-14 14-14s14 6 14 14v4H18v-4Z" fill="#B2A7F0" />
      <path d="M25 29a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM39 29a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" fill="#202833" />
      <path d="M27 34c2.6 2 7.4 2 10 0" stroke="#202833" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 60c1-10 8-16 17-17l7 6 7-6c9 1 16 7 17 17H8Z" fill="#F7FAFB" />
      <path d="m25 43 7 6 7-6-3 17h-8l-3-17Z" fill="#49BFD0" />
      <circle cx="47" cy="48" r="5" fill="#8474D8" />
      <path d="M45 48h4M47 46v4" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 0,
      from: "assistant",
      text: "Hi, I'm the SCIBEX Guide. What would you like to explore?",
    },
  ]);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const endRef = useRef(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sendMessage = (value) => {
    const question = value.trim();
    if (!question) return;
    const answer = getAssistantReply(question);
    setMessages((current) => [
      ...current,
      { id: nextId.current++, from: "user", text: question },
      { id: nextId.current++, from: "assistant", ...answer },
    ]);
    setDraft("");
  };

  return (
    <div className="chat-widget">
      <section
        id="scibex-chat-panel"
        className="chat-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="chat-title"
        hidden={!open}
      >
          <header className="chat-header">
            <GuideMascot className="chat-mascot" />
            <div className="chat-heading">
              <h2 id="chat-title">SCIBEX Guide</h2>
              <p>Website assistant</p>
            </div>
            <button
              type="button"
              className="chat-close"
              aria-label="Close chat"
              onClick={() => {
                setOpen(false);
                launcherRef.current?.focus();
              }}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div
            className="chat-messages"
            role="log"
            aria-label="Chat conversation"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chat-message chat-message-${message.from}`}
              >
                {message.from === "assistant" && (
                  <GuideMascot className="chat-message-mascot" />
                )}
                <div className="chat-bubble">
                  <p>{message.text}</p>
                  {message.href && (
                    <Link
                      href={message.href}
                      onClick={() => {
                        setOpen(false);
                        launcherRef.current?.focus();
                      }}
                    >
                      {message.linkLabel}
                    </Link>
                  )}
                </div>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="chat-quick-questions" aria-label="Suggested questions">
                {quickQuestions.map((question) => (
                  <button
                    type="button"
                    key={question}
                    onClick={() => sendMessage(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="chat-compose"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(draft);
            }}
          >
            <label className="sr-only" htmlFor="scibex-chat-input">Ask the SCIBEX Guide</label>
            <input
              ref={inputRef}
              id="scibex-chat-input"
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about SCIBEX..."
              autoComplete="off"
            />
            <button type="submit" aria-label="Send message" disabled={!draft.trim()}>
              <Send size={17} aria-hidden="true" />
            </button>
          </form>
          <p className="chat-disclaimer">Site information only. Not medical advice.</p>
      </section>

      <button
        ref={launcherRef}
        type="button"
        className={`chat-launcher ${open ? "is-open" : ""}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="scibex-chat-panel"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={18} aria-hidden="true" /> : <GuideMascot className="chat-launcher-mascot" />}
        <span>{open ? "Close guide" : "Ask SCIBEX"}</span>
        {!open && <MessageCircle size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}
