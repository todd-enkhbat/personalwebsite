"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import "./background-dialog.css";

export function BackgroundDialog({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const { overflow, scrollbarGutter } = root.style;
    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
    };
  }, [open]);

  return (
    <>
      <button className="background-trigger" type="button" aria-haspopup="dialog" onClick={() => {
        dialog.current?.showModal();
        setOpen(true);
      }}>
        Education &amp; background <span aria-hidden="true">+</span>
      </button>
      <dialog ref={dialog} className="background-dialog" aria-labelledby="background-dialog-title" onClose={() => setOpen(false)} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
        <div className="background-dialog__panel">
          <header className="background-dialog__header">
            <h2 id="background-dialog-title">Education &amp; background</h2>
            <button type="button" className="background-dialog__close" aria-label="Close education and background" autoFocus onClick={() => dialog.current?.close()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
          </header>
          <div className="background-dialog__body">{children}</div>
        </div>
      </dialog>
    </>
  );
}
