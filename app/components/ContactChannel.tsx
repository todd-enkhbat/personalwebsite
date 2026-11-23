"use client";

import { useEffect, useRef, useState } from "react";
import type { ContactMapItem } from "../data/content";
import { ContactLogo } from "./ContactLogo";

export function ContactChannel({ item, right = false }: { item: ContactMapItem; right?: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const emailMenu = useRef<HTMLDetailsElement>(null);
  const isEmail = item.href.startsWith("mailto:");
  const value = isEmail ? item.href.slice(7).split("?")[0] : item.href;

  useEffect(() => {
    if (!isEmail) return;
    function dismiss(event: PointerEvent) {
      if (emailMenu.current && !emailMenu.current.contains(event.target as Node)) {
        emailMenu.current.open = false;
      }
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [isEmail]);

  useEffect(() => {
    if (status !== "copied") return;
    const timeout = window.setTimeout(() => setStatus("idle"), 3000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const label = <><strong>{item.label}</strong><em>{item.note}</em></>;

  return (
    <div className={`contact-map__item${right ? " contact-map__item--right" : ""}`}>
      <span className="contact-map__glyph" aria-hidden="true"><ContactLogo href={item.href} /></span>
      <div className="contact-map__text">
        <div className="contact-channel__main">
          {isEmail ? (
            <details ref={emailMenu} className="contact-channel__email" onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false;
            }} onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}>
              <summary className="contact-channel__link" title="Choose where to write an email">{label}</summary>
              <div className="contact-channel__email-menu">
                <span>Write an email</span>
                <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(value)}`} target="_blank" rel="noreferrer">Gmail</a>
                <a href={`https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(value)}`} target="_blank" rel="noreferrer">Outlook</a>
                <a href={item.href}>Default mail app</a>
              </div>
            </details>
          ) : (
            <a className="contact-channel__link" href={item.href} target="_blank" rel="noreferrer" aria-label={`Visit ${item.label} (opens in a new tab)`}>{label}</a>
          )}
          <button className="contact-channel__copy" data-copied={status === "copied"} type="button" onClick={copy} title={status === "copied" ? "Copied!" : `Copy ${isEmail ? "email" : "link"}`} aria-label={`Copy ${item.label} ${isEmail ? "address" : "link"}`}>
            <svg key={status} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {status === "copied" ? <path d="m5 12 4 4L19 6" /> : <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h4" /></>}
            </svg>
          </button>
        </div>
        <span className={status === "error" ? "contact-channel__error" : "contact-channel__status"} role="status">
          {status === "copied" ? `${item.label} ${isEmail ? "address" : "link"} copied.` : status === "error" ? "Select and copy below:" : ""}
        </span>
        {status === "error" && (
          <input className="contact-channel__fallback" aria-label={`${item.label} to copy manually`} value={value} readOnly spellCheck={false} onFocus={(event) => event.currentTarget.select()} />
        )}
      </div>
    </div>
  );
}
