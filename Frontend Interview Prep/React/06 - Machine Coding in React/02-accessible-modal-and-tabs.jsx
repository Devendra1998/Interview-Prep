import React, { useEffect, useId, useRef, useState } from "react";

/**
 * Topic: Accessible Modal (Escape + Focus Restore) & Tabs with useId()
 */
export function AccessibleModal({ open, title, onClose, children }) {
  const closeBtnRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const previousFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <h2 id={titleId}>{title}</h2>
        {children}
        <button ref={closeBtnRef} type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export function AccessibleTabs({ tabs }) {
  const [active, setActive] = useState(0);
  const baseId = useId();

  return (
    <div>
      <div role="tablist">
        {tabs.map((t, idx) => (
          <button
            key={t.label}
            id={`${baseId}-tab-${idx}`}
            role="tab"
            type="button"
            aria-selected={active === idx}
            aria-controls={`${baseId}-panel-${idx}`}
            tabIndex={active === idx ? 0 : -1}
            onClick={() => setActive(idx)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div
        id={`${baseId}-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
      >
        {tabs[active]?.content}
      </div>
    </div>
  );
}
