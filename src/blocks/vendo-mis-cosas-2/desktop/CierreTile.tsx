"use client";

/**
 * CierreTile — tarjeta del catálogo de Vendo Mis Cosas (variante «Sello», elegida por Julio el 01/12/2026).
 * El cierre va como sello con reloj sobre la foto: «Cierra hoy 9:00pm» si cierra hoy, si no «Cierra 01/12».
 * Propia del bloque: OfferCard no cambia. Barra turquesa de Negociable.
 */
import { useState } from "react";
import type { JSX } from "react";

function Heart({ on, onToggle }: { on: boolean; onToggle: () => void }): JSX.Element {
  return (
    <button type="button" className="ct-fav" aria-pressed={on} aria-label={on ? "Quitar de favoritos" : "Marcar como favorito"} onClick={onToggle}>
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
        <path d="M12 20.3s-7.5-4.6-7.5-10.1A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.5-7.5 10.1-7.5 10.1Z"
          fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

const two = (n: number): string => String(n).padStart(2, "0");

/** «Cierra hoy 9:00pm» (mismo día que `now`) o «Cierra 01/12». */
export function cierreLabel(at: Date, now: Date): string {
  if (at.toDateString() !== now.toDateString()) return `Cierra ${two(at.getDate())}/${two(at.getMonth() + 1)}`;
  const h = at.getHours();
  return `Cierra hoy ${h % 12 || 12}:${two(at.getMinutes())}${h < 12 ? "am" : "pm"}`;
}

/** `at`/`now` son null en el servidor: el sello se reserva sin texto hasta conocer la fecha del navegador. */
export default function CierreTile({ name, image, alt, at, now }: { name: string; image: string; alt: string; at: Date | null; now: Date | null }): JSX.Element {
  const [fav, setFav] = useState(false);
  return (
    <article className="ct">
      <div className="ct-photo">
        <img src={image} alt={alt} loading="lazy" />
        <span className="ct-seal" aria-hidden={!at}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
          </svg>
          {at && now ? cierreLabel(at, now) : "Cierra"}
        </span>
        <Heart on={fav} onToggle={() => setFav(!fav)} />
      </div>
      <div className="ct-body"><h3 className="ct-name">{name}</h3></div>
      <style href="vm-cierre-tile" precedence="default">{CT_CSS}</style>
    </article>
  );
}

const CT_CSS = `
.ct { --v700: #3B1782; --v600: #4C1EBC; --v500: #8460E5; --line: #ECE6FB;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  position: relative; display: flex; flex-direction: column; height: 100%; min-width: 0; overflow: hidden; border-radius: 14px; background: #fff;
  font-family: var(--vmc-font-display, 'Plus Jakarta Sans', sans-serif); color: #191C1C;
  border: 1px solid var(--line); box-shadow: 0 1px 2px rgba(46,15,112,0.04);
  transition: box-shadow 240ms var(--ease), transform 240ms var(--ease); }
/* Barra Negociable (turquesa), más fina que en OfferCard. */
.ct::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 6px; background: linear-gradient(90deg, #00edee 0%, #00d2d3 50%, #009597 100%); }
.ct:hover { transform: translateY(-2px); box-shadow: 0 14px 28px -18px rgba(46,15,112,0.45); }

.ct-photo { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #F4F2F8; }
.ct-photo img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 400ms var(--ease); }
.ct:hover .ct-photo img { transform: scale(1.03); }

.ct-fav { position: absolute; z-index: 2; top: 8px; right: 8px; display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border: 0; border-radius: 50%;
  color: var(--v600); background: rgba(255,255,255,0.92); box-shadow: 0 4px 12px -4px rgba(28,11,79,0.35); cursor: pointer; transition: transform 160ms var(--ease), color 160ms; }
.ct-fav:hover { transform: scale(1.08); }
.ct-fav[aria-pressed="true"] { color: #D9467A; }
.ct-fav:focus-visible { outline: 2px solid var(--v500); outline-offset: 2px; }

/* Sello de cierre sobre la foto. */
.ct-seal { position: absolute; z-index: 2; left: 8px; bottom: 8px; display: inline-flex; align-items: center; gap: 6px; max-width: calc(100% - 16px); padding: 5px 10px 5px 8px; border-radius: 999px;
  font-size: 12px; line-height: 16px; font-weight: 700; color: var(--v700); white-space: nowrap; font-variant-numeric: tabular-nums;
  background: rgba(255,255,255,0.88); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); box-shadow: 0 6px 14px -8px rgba(28,11,79,0.45); }
.ct-seal svg { flex: none; }
.ct-seal[aria-hidden="true"] { visibility: hidden; }

.ct-body { padding: 14px 14px 20px; }
.ct-name { margin: 0; min-height: 40px; font-size: 15px; line-height: 20px; font-weight: 700; letter-spacing: -0.01em; color: var(--v700);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

@container (max-width: 400px) {
  .ct-body { padding: 12px 12px 18px; }
  .ct-seal { padding: 4px 8px 4px 6px; font-size: 11px; gap: 4px; }
}
@media (prefers-reduced-motion: reduce) {
  .ct, .ct-photo img, .ct-fav { transition: none; }
  .ct:hover { transform: none; }
  .ct:hover .ct-photo img { transform: none; }
}
`;
