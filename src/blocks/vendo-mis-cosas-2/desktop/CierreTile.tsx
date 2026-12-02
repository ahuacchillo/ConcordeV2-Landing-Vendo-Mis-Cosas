"use client";

/**
 * CierreTile — tarjeta del catálogo de Vendo Mis Cosas (variante «Sello», elegida por Julio el 01/12/2026).
 * El cierre va como sello con reloj sobre la foto: «Cierra hoy 9:00pm» si cierra hoy, si no «Cierra 01/12».
 * Propia del bloque: OfferCard no cambia. Barra turquesa de Negociable.
 * SubasCars la reutiliza con `href` (toda la tarjeta enlaza a la oferta), `children` (datos bajo el nombre) y la barra en --ct-bar.
 */
import type { JSX, ReactNode } from "react";

import LikeButton from "@/src/components/LikeButton";

const two = (n: number): string => String(n).padStart(2, "0");

/** «Cierra hoy 9:00pm» (mismo día que `now`) o «Cierra 01/12». */
export function cierreLabel(at: Date, now: Date): string {
  if (at.toDateString() !== now.toDateString()) return `Cierra ${two(at.getDate())}/${two(at.getMonth() + 1)}`;
  const h = at.getHours();
  return `Cierra hoy ${h % 12 || 12}:${two(at.getMinutes())}${h < 12 ? "am" : "pm"}`;
}

/** `at`/`now` son null en el servidor: el sello se reserva sin texto hasta conocer la fecha del navegador. */
export default function CierreTile({ name, image, alt, at, now, href, children }: {
  name: string; image: string; alt: string; at: Date | null; now: Date | null; href?: string; children?: ReactNode;
}): JSX.Element {
  return (
    <article className="ct">
      {href ? <a className="ct-hit" href={href} aria-label={`Ver detalle de ${alt}`} /> : null}
      <div className="ct-photo">
        <img src={image} alt={alt} loading="lazy" />
        <span className="ct-seal" aria-hidden={!at}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
          </svg>
          {at && now ? cierreLabel(at, now) : "Cierra"}
        </span>
        <span className="ct-fav"><LikeButton size="md" aria-label={`Guardar ${name}`} /></span>
      </div>
      <div className="ct-body"><h3 className="ct-name">{name}</h3>{children}</div>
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
.ct::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 6px; background: var(--ct-bar, linear-gradient(90deg, #00edee 0%, #00d2d3 50%, #009597 100%)); }
.ct-hit { position: absolute; inset: 0; z-index: 1; border-radius: inherit; }
.ct-hit:focus-visible { outline: none; }
.ct:has(.ct-hit:focus-visible) { outline: 2px solid var(--v500); outline-offset: 3px; }
.ct:hover { transform: translateY(-2px); box-shadow: 0 14px 28px -18px rgba(46,15,112,0.45); }

.ct-photo { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #F4F2F8; }
.ct-photo img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 400ms var(--ease); }
.ct:hover .ct-photo img { transform: scale(1.03); }

/* Favorito: LikeButton de Concorde (md, 32 px) sobre la foto. */
.ct-fav { position: absolute; z-index: 2; top: 8px; right: 8px; display: flex; }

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
  .ct, .ct-photo img { transition: none; }
  .ct:hover { transform: none; }
  .ct:hover .ct-photo img { transform: none; }
}
`;
