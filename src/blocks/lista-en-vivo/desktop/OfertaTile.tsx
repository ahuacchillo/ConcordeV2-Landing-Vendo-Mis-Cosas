"use client";

/**
 * OfertaTile — tarjeta de oferta propia del listado En vivo (no reemplaza a OfferCard, que usan otras páginas).
 * Tres propuestas inspiradas en las tarjetas de producto de Best Buy (01/12/2026):
 *   a «Vitrina»: foto sobre placa clara, nombre → inicio → precio, y acción «Ver oferta» a todo el ancho.
 *   b «Precio primero»: foto a sangre, etiqueta de inicio con ícono esmerilado y el precio como dato más fuerte.
 *   c «Agenda»: el día como ficha de calendario junto al nombre; el precio cierra la tarjeta.
 * Todas: misma altura (columna flexible, nombre en caja de 2 líneas), favorito, enlace a la oferta y barra En vivo naranja.
 */
import { useState } from "react";
import type { JSX } from "react";

import { Vidrio } from "@/src/components/Vidrio";

export type TileVariant = "a" | "b" | "c";

export type Oferta = { id: number; name: string; year: string; price: string; img: string; starts: string };

function Heart({ on, onToggle }: { on: boolean; onToggle: () => void }): JSX.Element {
  return (
    <button type="button" className="ot-fav" aria-pressed={on} aria-label={on ? "Quitar de favoritos" : "Marcar oferta como favorita"} onClick={onToggle}>
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
        <path d="M12 20.3s-7.5-4.6-7.5-10.1A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.5-7.5 10.1-7.5 10.1Z"
          fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

// «US$ 4,699» → monto grande con la moneda pequeña delante (como el precio de Best Buy).
function Price({ value }: { value: string }): JSX.Element {
  const amount = value.replace("US$", "").trim();
  return <span className="ot-price"><small>US$</small>{amount}</span>;
}

export default function OfertaTile({ o, variant }: { o: Oferta; variant: TileVariant }): JSX.Element {
  const [fav, setFav] = useState(false);
  const [day, time] = o.starts.split("\n");
  const [wd, dd, mm] = day.replace(/\./g, "").split(" ");
  const label = `${o.name}${o.year ? ` ${o.year}` : ""}`;
  return (
    <article className={`ot ot--${variant}`}>
      {/* Área de clic de toda la tarjeta (patrón de producción); el favorito va encima. */}
      <a className="ot-hit" href={`https://www.vmcsubastas.com/oferta/${o.id}`} aria-label={`Ver detalle de ${label}`} />
      <div className="ot-photo">
        <img src={o.img} alt={label} loading="lazy" />
        {variant === "a" ? <span className="ot-live">En vivo</span> : null}
        {variant !== "c" ? <Heart on={fav} onToggle={() => setFav(!fav)} /> : null}
      </div>
      <div className="ot-body">
        {variant === "c" ? (
          <div className="ot-head">
            <span className="ot-cal" aria-label={`Inicia ${day}, ${time}`}><small>{wd}</small><b>{dd}</b><small>{mm}</small></span>
            <div>
              <div className="ot-title"><h3 className="ot-name">{o.name}</h3><p className="ot-year">{o.year || " "}</p></div>
              <p className="ot-when" aria-hidden>Inicia {time}</p>
            </div>
          </div>
        ) : (
          <>
            {variant === "b" ? <p className="ot-chip"><Vidrio s="fecha" size={20} /><span>Inicia {day}<br />{time}</span></p> : null}
            <div className="ot-title"><h3 className="ot-name">{o.name}</h3><p className="ot-year">{o.year || " "}</p></div>
            {variant === "a" ? <p className="ot-when">Inicia {day}<br />{time}</p> : null}
          </>
        )}
        <div className="ot-foot">
          {variant === "b" ? <Vidrio s="precio" size={28} /> : null}
          <div className="ot-pricebox"><span className="ot-plabel">Precio base</span><Price value={o.price} /></div>
          {variant === "c" ? <Heart on={fav} onToggle={() => setFav(!fav)} /> : null}
        </div>
        {variant === "a" ? <span className="ot-cta" aria-hidden>Ver oferta</span> : null}
      </div>
      <style href="lv-oferta-tile" precedence="default">{OT_CSS}</style>
    </article>
  );
}

const OT_CSS = `
.ot { --ink: #191C1C; --v800: #2E0F70; --v700: #3B1782; --v600: #4C1EBC; --v500: #8460E5; --muted: #6B6878; --line: #ECE6FB; --plate: #F4F2F8; --orange: #ED8936;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  container: ot / inline-size;
  position: relative; display: flex; flex-direction: column; height: 100%; min-width: 0; overflow: hidden; border-radius: 14px; background: #fff;
  font-family: var(--vmc-font-display, 'Plus Jakarta Sans', sans-serif); color: var(--ink);
  border: 1px solid var(--line); box-shadow: 0 1px 2px rgba(46,15,112,0.04);
  transition: box-shadow 240ms var(--ease), transform 240ms var(--ease), border-color 240ms var(--ease); }
/* Barra En vivo: la seña de VMC, más fina que en OfferCard. */
.ot::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: linear-gradient(90deg, #FF9639 0%, #EF852E 50%, #BE3D00 100%); }
.ot:hover { transform: translateY(-2px); border-color: #DDCFF7; box-shadow: 0 14px 28px -18px rgba(46,15,112,0.45); }
.ot:has(.ot-hit:focus-visible) { outline: 2px solid var(--v500); outline-offset: 3px; }
.ot-hit { position: absolute; inset: 0; z-index: 1; border-radius: inherit; }
.ot-hit:focus-visible { outline: none; }
.ot ::selection { background: #E8DDFF; color: #22005C; }

.ot-photo { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: var(--plate); }
.ot-photo img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 400ms var(--ease); }
.ot:hover .ot-photo img { transform: scale(1.03); }

.ot-fav { position: absolute; z-index: 2; top: 8px; right: 8px; display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border: 0; border-radius: 50%;
  color: var(--v600); background: rgba(255,255,255,0.92); box-shadow: 0 4px 12px -4px rgba(28,11,79,0.35); cursor: pointer; transition: transform 160ms var(--ease), color 160ms; }
.ot-fav:hover { transform: scale(1.08); }
.ot-fav[aria-pressed="true"] { color: #D9467A; }
.ot-fav:focus-visible { outline: 2px solid var(--v500); outline-offset: 2px; }

.ot-body { display: flex; flex-direction: column; flex: 1; gap: 2px; padding: 14px 14px 18px; }
/* Nombre + año en una caja de alto fijo (nombre hasta 2 líneas): el año queda pegado al nombre y todas las tarjetas igualan. */
.ot-title { display: grid; align-content: start; gap: 2px; min-height: 58px; }
.ot-name { margin: 0; font-size: 15px; line-height: 20px; font-weight: 700; letter-spacing: -0.01em; color: var(--v700);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.ot-year { margin: 0; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted); font-variant-numeric: tabular-nums; }
.ot-when { margin: 10px 0 0; font-size: 12px; line-height: 16px; font-weight: 600; color: var(--muted); }

.ot-foot { display: flex; align-items: center; gap: 8px; margin-top: auto; padding-top: 14px; }
.ot-pricebox { display: grid; min-width: 0; }
.ot-plabel { font-size: 11px; line-height: 14px; font-weight: 600; color: var(--muted); }
.ot-price { display: inline-flex; align-items: baseline; gap: 3px; font-size: 22px; line-height: 26px; font-weight: 800; letter-spacing: -0.02em; color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
.ot-price small { font-size: 12px; font-weight: 700; letter-spacing: 0; color: var(--v700); }

/* a · Vitrina: foto en placa con aire, píldora En vivo discreta y acción a todo el ancho. */
.ot--a .ot-photo { margin: 8px 8px 0; border-radius: 10px; }
.ot-live { position: absolute; z-index: 2; top: 8px; left: 8px; display: inline-flex; align-items: center; gap: 6px; padding: 3px 9px 3px 7px; border-radius: 999px;
  font-size: 11px; line-height: 16px; font-weight: 700; color: var(--v800); background: rgba(255,255,255,0.92); }
.ot-live::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--orange); box-shadow: 0 0 0 3px rgba(237,137,54,0.22); }
.ot-cta { display: grid; place-items: center; height: 38px; margin-top: 12px; border-radius: 999px; font-size: 13px; font-weight: 700; color: var(--v700);
  border: 1.5px solid #CDBDF5; transition: background-color 200ms var(--ease), color 200ms, border-color 200ms; }
.ot--a:hover .ot-cta { background: var(--v700); border-color: var(--v700); color: #fff; }

/* b · Precio primero: etiqueta de inicio esmerilada arriba y el precio con ícono de vidrio abajo. */
.ot-chip { display: flex; align-items: center; gap: 8px; align-self: flex-start; margin: 0 0 10px; padding: 5px 10px 5px 6px; border-radius: 10px;
  font-size: 11px; line-height: 14px; font-weight: 700; color: var(--v700); background: #FFF4EA; }
.ot-chip .vd { flex: none; }
.ot--b .ot-price { font-size: 24px; line-height: 28px; }

/* c · Agenda: ficha de calendario con el día; la hora bajo el nombre. */
.ot-head { display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 12px; align-items: start; }
.ot-cal { display: grid; justify-items: center; padding: 6px 0 7px; border-radius: 12px; background: var(--plate); color: var(--v700); text-transform: uppercase; }
.ot-cal small { font-size: 10px; line-height: 12px; font-weight: 700; letter-spacing: 0.06em; color: var(--muted); }
.ot-cal b { font-size: 22px; line-height: 24px; font-weight: 800; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.ot--c .ot-when { margin-top: 6px; color: #B4541A; }
.ot--c .ot-foot { justify-content: space-between; border-top: 1px solid var(--line); margin-top: auto; }
.ot--c .ot-fav { position: relative; z-index: 2; top: auto; right: auto; background: var(--plate); box-shadow: none; }

/* Tarjeta angosta (2 columnas en celular, ~170 px). */
@container ot (max-width: 220px) {
  .ot-body { padding: 12px 12px 16px; }
  .ot-price, .ot--b .ot-price { font-size: 20px; line-height: 24px; }
  .ot--b .ot-foot > .vd { width: 22px; height: 22px; }
  .ot-chip { gap: 6px; padding: 4px 8px 4px 4px; font-size: 10.5px; }
  .ot-chip .vd { width: 16px; height: 16px; }
  /* c: la ficha de calendario pasa a una fila sobre el nombre. */
  .ot-head { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .ot-cal { display: inline-flex; justify-self: start; align-items: baseline; gap: 5px; padding: 3px 9px; border-radius: 8px; }
  .ot-cal b { font-size: 15px; line-height: 20px; }
  .ot--c .ot-fav { width: 30px; height: 30px; }
}
@media (prefers-reduced-motion: reduce) {
  .ot, .ot-photo img, .ot-fav, .ot-cta { transition: none; }
  .ot:hover { transform: none; }
  .ot:hover .ot-photo img { transform: none; }
}
`;
