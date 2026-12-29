import React, { createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Topic: Compound Accordion Component via Context + Portal Overlay
 */
const AccordionCtx = createContext(null);

export function Accordion({ children, defaultOpenId = null }) {
  const [openId, setOpenId] = useState(defaultOpenId);
  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));
  return <AccordionCtx.Provider value={{ openId, toggle }}>{children}</AccordionCtx.Provider>;
}

Accordion.Item = function AccordionItem({ id, title, children }) {
  const ctx = useContext(AccordionCtx);
  if (!ctx) throw new Error("Accordion.Item must be used inside <Accordion>");
  const isOpen = ctx.openId === id;
  return (
    <div>
      <button type="button" aria-expanded={isOpen} onClick={() => ctx.toggle(id)}>
        {title}
      </button>
      {isOpen ? <div>{children}</div> : null}
    </div>
  );
};

export function BodyPortal({ children }) {
  if (typeof document === "undefined") return null;
  return createPortal(children, document.body);
}
