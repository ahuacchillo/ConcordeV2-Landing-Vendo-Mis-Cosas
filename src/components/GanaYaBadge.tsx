import type { JSX } from "react";

/** Badge «Ganá Ya» de las ofertas Negociables. Copia de vmc-index-lab 2a2e50d (apps/index-lab/app/qa/home-index-ganaya/GanaYaBadge.tsx),
 *  solo la versión aprobada por el dueño (17/12/2026): magenta #e0359f → #ff5a5f, rayo de Material Symbols y la geometría de `.offer-pill`
 *  (18 px de alto, radio 999, 9 px, 700, mayúsculas, tracking .07em). Sin las propuestas v6 ni su selector. */
export const GANAYA_BADGE_CSS = `
.gy-badge { display: inline-flex; align-items: center; gap: 4px; width: max-content; height: 18px; padding: 0 8px 0 5px; border-radius: 999px;
  color: #fff; font-size: 9px; font-weight: 700; line-height: 1; letter-spacing: .07em; text-transform: uppercase; white-space: nowrap;
  background: linear-gradient(110deg, #e0359f 0%, #ff5a5f 100%);
  box-shadow: rgba(255,255,255,.35) 0 1px 0 inset, rgba(168,28,116,.35) 0 2px 6px; text-shadow: rgba(80,0,40,.25) 0 1px 2px; }
.gy-badge svg { flex: none; width: 11px; height: 11px; }
.gy-badge__well { display: contents; }
@media (forced-colors: active) { .gy-badge { border: 1px solid CanvasText; } }
`;

const RAYO = "M307.56-64.17l40-280H139.09l382.04-552.22h98.65l-40 320h251.31l-426 512.22h-97.53Z";

export default function GanaYaBadge({ className = "" }: { className?: string }): JSX.Element {
  return (
    <span className={`gy-badge ${className}`}>
      <span className="gy-badge__well"><svg viewBox="0 -960 960 960" aria-hidden="true"><path d={RAYO} fill="currentColor" /></svg></span>
      Ganá Ya
    </span>
  );
}
