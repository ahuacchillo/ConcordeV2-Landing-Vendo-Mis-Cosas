"use client";

/**
 * CierreTile — propuestas de tarjeta del catálogo de Vendo Mis Cosas con el cierre como dato principal (?cierre=a|b|c).
 * Propia del bloque: OfferCard no cambia. Mismo lenguaje que OfertaTile de En vivo, con la barra turquesa de Negociable.
 *   a «Sello»: el día de cierre en una píldora sobre la foto; la hora bajo el nombre.
 *   b «Agenda»: el día como ficha de calendario junto al nombre; la hora debajo.
 *   c «Pie de cierre»: el cierre cierra la tarjeta, separado por una línea, con el ícono esmerilado «fecha».
 * ponytail: textos de cierre fijos de muestra («<día>\n<hora>»); con datos reales, formatear desde la fecha.
 */
import { useState } from "react";
import type { JSX } from "react";

import { Vidrio } from "@/src/components/Vidrio";

export type CierreVariant = "a" | "b" | "c";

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

export default function CierreTile({ name, image, alt, closes, variant }: { name: string; image: string; alt: string; closes: string; variant: CierreVariant }): JSX.Element {
  const [fav, setFav] = useState(false);
  const [day, time] = closes.split("\n");
  const [wd, dd, mm] = day.replace(/\./g, "").split(" ");
  const heart = <Heart on={fav} onToggle={() => setFav(!fav)} />;
  return (
    <article className={`ct ct--${variant}`}>
      <div className="ct-photo">
        <img src={image} alt={alt} loading="lazy" />
        {variant === "a" ? <span className="ct-seal"><i aria-hidden />Cierra {day}</span> : null}
        {variant !== "b" ? heart : null}
      </div>
      <div className="ct-body">
        {variant === "b" ? (
          <div className="ct-head">
            <span className="ct-cal" aria-label={`Cierra ${day}`}><small>{wd}</small><b>{dd}</b><small>{mm}</small></span>
            <div><h3 className="ct-name">{name}</h3><p className="ct-time">Cierra {time}</p></div>
          </div>
        ) : (
          <h3 className="ct-name">{name}</h3>
        )}
        {variant === "a" ? <p className="ct-time ct-time--a">Hasta las {time}</p> : null}
        {variant === "b" ? <div className="ct-foot">{heart}</div> : null}
        {variant === "c" ? (
          <p className="ct-band"><Vidrio s="fecha" size={28} /><span><small>Cierra</small><b>{day}</b>{time}</span></p>
        ) : null}
      </div>
      <style href="vm-cierre-tile" precedence="default">{CT_CSS}</style>
    </article>
  );
}

const CT_CSS = `
.ct { --ink: #191C1C; --v700: #3B1782; --v600: #4C1EBC; --v500: #8460E5; --muted: #6B6878; --line: #ECE6FB; --lav: #F5F0FF;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  container: ct / inline-size;
  position: relative; display: flex; flex-direction: column; height: 100%; min-width: 0; overflow: hidden; border-radius: 14px; background: #fff;
  font-family: var(--vmc-font-display, 'Plus Jakarta Sans', sans-serif); color: var(--ink);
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

.ct-body { display: flex; flex-direction: column; flex: 1; gap: 4px; padding: 14px 14px 20px; }
.ct-name { margin: 0; min-height: 40px; font-size: 15px; line-height: 20px; font-weight: 700; letter-spacing: -0.01em; color: var(--v700);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.ct-time { margin: 0; font-size: 12px; line-height: 16px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }

/* a · Sello: píldora esmerilada sobre la foto con el día; la hora en el cuerpo. */
.ct-seal { position: absolute; z-index: 2; left: 8px; bottom: 8px; display: inline-flex; align-items: center; gap: 6px; max-width: calc(100% - 16px); padding: 5px 10px 5px 8px; border-radius: 999px;
  font-size: 12px; line-height: 16px; font-weight: 700; color: var(--v700); white-space: nowrap; background: rgba(255,255,255,0.88); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  box-shadow: 0 6px 14px -8px rgba(28,11,79,0.45); }
.ct-seal i { flex: none; width: 14px; height: 14px; background: var(--v700);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.4' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M12 7v5l3 2'/%3E%3C/svg%3E") center / contain no-repeat;
          mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.4' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M12 7v5l3 2'/%3E%3C/svg%3E") center / contain no-repeat; }
.ct-time--a { margin-top: auto; }

/* b · Agenda: ficha de calendario con el día; la hora bajo el nombre; favorito al pie. */
.ct-head { display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 12px; align-items: start; }
.ct-cal { display: grid; justify-items: center; padding: 6px 0 7px; border-radius: 12px; background: var(--lav); color: var(--v700); text-transform: uppercase; }
.ct-cal small { font-size: 10px; line-height: 12px; font-weight: 700; letter-spacing: 0.06em; color: var(--muted); }
.ct-cal b { font-size: 22px; line-height: 24px; font-weight: 800; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.ct--b .ct-time { margin-top: 2px; color: var(--v600); }
.ct-foot { display: flex; justify-content: flex-end; margin-top: auto; padding-top: 8px; }
.ct--b .ct-fav { position: relative; top: auto; right: auto; background: var(--lav); box-shadow: none; }

/* c · Pie de cierre: franja separada con el ícono esmerilado «fecha». */
.ct-band { display: flex; align-items: center; gap: 10px; margin: auto 0 0; padding-top: 12px; border-top: 1px solid var(--line); font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted); }
.ct-band .vd { flex: none; }
.ct-band span { display: grid; min-width: 0; }
.ct-band small { font-size: 10px; line-height: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
.ct-band b { font-size: 13px; line-height: 18px; font-weight: 700; color: var(--v700); }

/* Tarjeta angosta (2 columnas en celular). */
@container ct (max-width: 220px) {
  .ct-body { padding: 12px 12px 18px; }
  .ct-seal { padding: 4px 8px 4px 6px; font-size: 11px; gap: 4px; }
  .ct-head { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .ct-cal { display: inline-flex; justify-self: start; align-items: baseline; gap: 5px; padding: 3px 9px; border-radius: 8px; }
  .ct-cal b { font-size: 15px; line-height: 20px; }
  .ct-band { gap: 8px; }
  .ct-band .vd { width: 24px; height: 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .ct, .ct-photo img, .ct-fav { transition: none; }
  .ct:hover { transform: none; }
  .ct:hover .ct-photo img { transform: none; }
}
`;
