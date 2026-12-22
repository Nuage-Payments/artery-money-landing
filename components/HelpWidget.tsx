"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ARTICLES, SUGGESTED, articleUrl, type HelpArticle } from "./helpArticles";
import { LINKS } from "./links";

type Props = {
  /** Set inside the partner dashboard so emails arrive tagged with the partner. */
  partnerId?: string;
};

function matches(a: HelpArticle, q: string) {
  const hay = `${a.title} ${a.summary} ${a.section} ${a.keywords ?? ""}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

export default function HelpWidget({ partnerId }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return SUGGESTED.map((slug) => ARTICLES.find((a) => a.slug === slug)!).filter(Boolean);
    return ARTICLES.filter((a) => matches(a, q));
  }, [query]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const subject = partnerId ? `Partner ${partnerId} – ` : "Exploring Artery – ";
  const mailto = `mailto:${LINKS.supportEmail}?subject=${encodeURIComponent(subject + (query.trim() || "Question"))}`;

  return (
    <div className="help">
      {open && (
        <div className="help-panel" role="dialog" aria-modal="false" aria-labelledby="help-title">
          <div className="help-head">
            <div>
              <div className="help-kicker">Help</div>
              <h2 className="help-title" id="help-title">How can we help?</h2>
            </div>
            <button
              type="button"
              className="help-close"
              aria-label="Close help"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
            >
              ×
            </button>
          </div>

          <label className="help-search">
            <span className="sr-only">Search the knowledge base</span>
            <input
              ref={inputRef}
              type="search"
              placeholder="Search: settlement, PIN, API keys…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <div className="help-body">
            <div className="help-label">{query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Suggested"}</div>
            {results.length > 0 ? (
              <ul className="help-list">
                {results.map((a) => (
                  <li key={a.slug}>
                    <a className="help-article" href={articleUrl(a)}>
                      <span className="help-article-title">
                        {a.title}
                        {a.video && <span className="help-tag">Video</span>}
                      </span>
                      <span className="help-article-sum">{a.summary}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="help-empty">No articles match that yet. Try another word, or email us below.</p>
            )}

            <div className="help-quick">
              <a href={LINKS.knowledgeBase}>Browse the knowledge base →</a>
              <a href={LINKS.apiDocs}>Read the API docs →</a>
            </div>
          </div>

          <div className="help-foot">
            <div className="help-foot-h">Still stuck?</div>
            <a className="help-email" href={mailto}>
              Email {LINKS.supportEmail}
            </a>
            <p className="help-fine">
              Our team replies by email on business days. To report fraud, email{" "}
              <a href={`mailto:${LINKS.fraudEmail}`}>{LINKS.fraudEmail}</a>.
            </p>
          </div>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        className="help-button"
        aria-expanded={open}
        aria-label={open ? "Close help" : "Open help"}
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9.5 9.3a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="17" r="1.1" fill="currentColor" />
        </svg>
        <span>Help</span>
      </button>
    </div>
  );
}
