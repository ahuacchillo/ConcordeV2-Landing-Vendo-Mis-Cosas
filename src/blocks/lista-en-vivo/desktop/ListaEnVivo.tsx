"use client";

/**
 * Listado de ofertas En vivo (vmcsubastas.com/en-vivo.html) montado con Concorde: LandingShell (Header + Sidebar),
 * banner naranja de producción y OfferCard live.
 * Cambio respecto de producción: sin bloques por día con cabecera. Cada oferta es independiente, así que va en un solo
 * grid continuo con su día y hora de inicio dentro de la tarjeta, ordenado por la más próxima.
 */
import type { JSX } from "react";

import OfferCard from "@/src/components/OfferCard";
import OfertaTile, { type TileVariant } from "./OfertaTile";
import TodayIcon from "@/src/components/TodayIcon";
import OfferIcon from "@/src/components/OfferIcon";
import CategoryIcon from "@/src/components/CategoryIcon";
import BusinessIcon from "@/src/components/BusinessIcon";
import LandingShell from "@/src/blocks/landing-shell/desktop/LandingShell";
import type { SidebarNavItem } from "@/src/blocks/sidebar/desktop/Sidebar";
export { LISTA_EN_VIVO_WIDTH, LISTA_EN_VIVO_HEIGHT, LISTA_EN_VIVO_MOBILE_WIDTH, LISTA_EN_VIVO_MOBILE_HEIGHT } from "./dimensions";

const CDN = "https://cdn.vmcsubastas.com";

// Ofertas reales de /en-vivo.html (captura del 01/12/2026), ya ordenadas por inicio.
// ponytail: instantánea fija; con API, formatear el inicio de cada oferta y ordenar por él.
const OFFERS = [
  { id: 63973, name: "DFSK Glory", year: "2022", price: "US$ 4,699", img: "https://cdn.vmcsubastas.com/images/auction/63973/s_6ab6950bca62d.jpeg", starts: "mié. 02 dic.\n1:00 p. m." },
  { id: 63974, name: "SWM G03", year: "2024", price: "US$ 3,699", img: "https://cdn.vmcsubastas.com/images/auction/63974/s_6b0081fc96ca7.jpg", starts: "mié. 02 dic.\n1:00 p. m." },
  { id: 63964, name: "Lote de 06 equipos de linea amarilla Inoperativos", year: "", price: "US$ 14,499", img: "https://cdn.vmcsubastas.com/images/auction/63964/s_6b047aca10366.png", starts: "jue. 03 dic.\n1:00 p. m." },
  { id: 63963, name: "Toyota Hilux", year: "2011", price: "US$ 15,799", img: "https://cdn.vmcsubastas.com/images/auction/63963/s_6b0475402dc3b.jpeg", starts: "jue. 03 dic.\n1:00 p. m." },
  { id: 64007, name: "Hyundai Grand i10", year: "2023", price: "US$ 2,999", img: "https://cdn.vmcsubastas.com/images/auction/64007/s_6b0e28ba5fc6b.jpeg", starts: "vie. 04 dic.\n12:30 p. m." },
  { id: 64005, name: "Toyota Hilux", year: "2018", price: "US$ 2,499", img: "https://cdn.vmcsubastas.com/images/auction/64005/s_6b0e260e644fd.jpeg", starts: "vie. 04 dic.\n12:30 p. m." },
  { id: 64008, name: "Chery Tiggo 2", year: "2026", price: "US$ 2,199", img: "https://cdn.vmcsubastas.com/images/auction/64008/s_6b0e29ad93b4e.jpeg", starts: "vie. 04 dic.\n12:30 p. m." },
  { id: 64006, name: "Jeep Grand Cherokee", year: "2020", price: "US$ 4,999", img: "https://cdn.vmcsubastas.com/images/auction/64006/s_6b0e2753a4db2.jpeg", starts: "vie. 04 dic.\n12:30 p. m." },
  { id: 63961, name: "Massey Ferguson MF 6712", year: "2021", price: "US$ 18,999", img: "https://cdn.vmcsubastas.com/images/auction/63961/s_6aff12507cafb.jpeg", starts: "vie. 04 dic.\n12:30 p. m." },
  { id: 63962, name: "CASE PUMA 155 SPS", year: "2017", price: "US$ 20,999", img: "https://cdn.vmcsubastas.com/images/auction/63962/s_6aff15422634f.jpeg", starts: "vie. 04 dic.\n12:30 p. m." },
];

const NAV: SidebarNavItem[] = [
  { id: "hoy", icon: (s) => <TodayIcon size={22} state={s} />, label: "Hoy" },
  {
    id: "oferta", icon: (s) => <OfferIcon size={22} state={s} />, label: "Tipo de oferta", count: 2,
    subitems: [
      { id: "en-vivo", label: "En vivo", count: OFFERS.length },
      { id: "negociable", label: "Negociable", count: 26 },
    ],
  },
  { id: "categoria", icon: (s) => <CategoryIcon size={22} state={s} />, label: "Categorías", count: 2 },
  { id: "empresas", icon: (s) => <BusinessIcon size={22} state={s} />, label: "Empresas", count: 2 },
];

// Propuestas de tarjeta (?card=a|b|c); sin parámetro, la tarjeta actual (OfferCard).
const CARDS: { id: TileVariant | null; label: string }[] = [
  { id: null, label: "Actual" }, { id: "a", label: "A · Vitrina" }, { id: "b", label: "B · Precio primero" }, { id: "c", label: "C · Agenda" },
];

function ListaBody({ card }: { card: TileVariant | null }): JSX.Element {
  return (
    <div className="lv">
      <nav className="lv-variants" aria-label="Propuestas de tarjeta">
        <span>Tarjeta</span>
        {CARDS.map((c) => (
          <a key={c.label} href={c.id ? `?card=${c.id}` : "?"} aria-current={c.id === card ? "page" : undefined}>{c.label}</a>
        ))}
      </nav>
      <section className="lv-banner" aria-label="Subastas de autos en vivo">
        <img src={`${CDN}/front/images/offer-listing/banner-live.webp`} alt="" />
        <h1>Subastas de autos en vivo</h1>
        <p><span>Ofertas</span><b>{OFFERS.length}</b></p>
      </section>
      <section className="lv-list" aria-label="Ofertas en vivo">
        <div className="lv-grid">
          {card ? OFFERS.map((o) => <OfertaTile key={o.id} o={o} variant={card} />) : OFFERS.map((o) => (
            <a className="lv-item" key={o.id} href={`https://www.vmcsubastas.com/oferta/${o.id}`} aria-label={`Ver detalle de ${o.name} ${o.year}`}>
              <OfferCard variant="live" name={o.name} year={o.year} price={o.price} imageSrc={o.img} imageAlt={`${o.name} ${o.year}`}
                detail={`Inicia ${o.starts}`} elevated interactive={false} />
            </a>
          ))}
        </div>
      </section>
      <style>{LV_CSS}</style>
    </div>
  );
}

const LV_CSS = `
.lv { container: lv / inline-size; display: grid; align-content: start; gap: 16px; min-height: calc(100dvh - 64px); padding: 16px; background: #F2F4F3; font-family: var(--vmc-font-display); }
.lv *, .lv *::before, .lv *::after { box-sizing: border-box; }
/* Banner de producción: foto a sangre, píldora de vidrio y contador en mono. */
.lv-banner { position: relative; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; aspect-ratio: 766 / 192; min-height: 140px;
  padding: 10px 20px; overflow: hidden; background: #EF852E; box-shadow: 0 8px 16px rgba(0,0,0,0.12); }
.lv-banner img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: left; }
.lv-banner h1 { position: relative; margin: 0; padding: 6px 12px; border: 1.2px solid #CFBAFF; border-radius: 999px; color: #fff; font-size: 16px; line-height: 20px; font-weight: 600;
  text-shadow: 0 1px 2px rgba(0,0,0,0.22); background: linear-gradient(to left, rgba(255,255,255,0.3), rgba(255,255,255,0.08)); box-shadow: 0 4px 12px rgba(0,0,0,0.18), inset 0 1px 4px rgba(255,255,255,0.55); }
.lv-banner p { position: relative; display: flex; align-items: center; gap: 16px; margin: 20px 16px 0 0; align-self: center; color: #fff; }
.lv-banner p span { font-size: 24px; line-height: 30px; font-weight: 700; }
.lv-banner p b { font-family: var(--vmc-font-mono, 'Roboto Mono', monospace); font-size: 92px; line-height: 1; letter-spacing: -2px; text-shadow: 0 4px 12px rgba(0,0,0,0.18); }
/* Un solo grid continuo, sin cabeceras por día. */
.lv-list { padding: 16px; border: 1px solid rgba(32,0,104,0.07); border-radius: 8px; background: #fff; box-shadow: 0 2px 10px rgba(32,0,104,0.06); }
.lv-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
/* Selector de propuestas (solo para revisar; no es parte de la pantalla). */
.lv-variants { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 6px; border-radius: 999px; background: #fff; border: 1px dashed #CDBDF5; justify-self: start; }
.lv-variants span { padding: 0 8px 0 10px; font-size: 12px; font-weight: 700; color: #6B6878; }
.lv-variants a { padding: 6px 12px; border-radius: 999px; font-size: 12px; line-height: 16px; font-weight: 700; color: #3B1782; text-decoration: none; }
.lv-variants a:hover { background: #F5F0FF; }
.lv-variants a[aria-current] { color: #fff; background: #3B1782; }
.lv-variants a:focus-visible { outline: 2px solid #8460E5; outline-offset: 2px; }
.lv-item { display: block; min-width: 0; color: inherit; text-decoration: none; border-radius: 8px; }
.lv-item:focus-visible { outline: 2px solid #8460E5; outline-offset: 3px; }
/* OfferCard fluida: ancho de la celda, foto en proporción, igual altura (nombre en 1 línea como producción, inicio en 2 líneas). */
.lv .pcard { width: 100%; height: auto; }
.lv .pcard__img { height: auto; aspect-ratio: 170 / 112; }
.lv .pcard__body { height: auto; }
.lv .pcard__year { min-height: 16px; }
@container lv (max-width: 639px) {
  .lv-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .lv-list { padding: 12px; }
  /* Alto fijo: con aspect-ratio + min-height el banner forzaba un ancho mínimo de 388 px y desbordaba. */
  .lv-banner { aspect-ratio: auto; height: 142px; min-height: 0; padding: 8px 10px; }
  .lv-banner h1 { min-width: 0; padding: 4px 10px; font-size: 11.5px; line-height: 14.5px; }
  .lv-banner p { flex: none; }
  .lv-banner p { gap: 8px; margin: 0 4px 0 0; }
  .lv-banner p span { font-size: 13px; }
  .lv-banner p b { font-size: 42px; letter-spacing: -1px; }
}
@media (max-width: 1023px) { .lv { padding: 14px 14px 32px; gap: 12px; } }
`;

export default function ListaEnVivo({ card = null }: { card?: TileVariant | null }): JSX.Element {
  return <LandingShell body={() => <ListaBody card={card} />} primaryItems={NAV} defaultActiveId="oferta" />;
}
