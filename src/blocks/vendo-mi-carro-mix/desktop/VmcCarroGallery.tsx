"use client";

/**
 * Bloque «Vendo Mi Carro» del home de vmcsubastas.com (section.offer-gallery, 17/12/2026): cabecera con logo, «N ofertas» y
 * «Ver todo el lote»; destacado grande a la izquierda y listado de 2 columnas a la derecha. Marcado y CSS copiados del home en vivo
 * (reglas calculadas en headless; mismo bloque que VmcCosasGallery de vmc-index-lab). Fotos en /public/vendo-mi-carro.
 * Cambios sobre producción: sin la píldora «Recibe propuestas» (Julio, 17/12: ya no existe) y, en su lugar, el badge «Ganá Ya»
 * (dueño, 17/12): junto a Destacado en el destacado y arriba del título en el listado. Las ofertas sin Ganá Ya quedan sin píldora.
 */
import { useState, useSyncExternalStore } from "react";
import type { JSX } from "react";
import GanaYaBadge, { GANAYA_BADGE_CSS } from "@/src/components/GanaYaBadge";

const VMC = "https://www.vmcsubastas.com";

// Las 7 ofertas que muestra el home (de 10 en el lote), en su orden. Cierre real de cada /oferta/{id}.
// ponytail: instantánea fija del 17/12/2026; con API, leer el lote y sus cierres.
// ponytail: qué ofertas tienen Ganá Ya es de muestra (5 de 7, como en vmc-index-lab) para ver las dos variantes; luego vendrá del API.
const OFFERS = [
  { id: 63794, name: "Hyundai Tucson", year: "2018", gear: "Automática", fuel: "Gasolina", city: "Lima", at: "2026-12-18T20:00", photos: 7, ganaya: true },
  { id: 64039, name: "Cupra Formentor", year: "2023", gear: "Automática", fuel: "Gasolina", city: "Arequipa", at: "2026-12-19T20:00", ganaya: true },
  { id: 63783, name: "Honda Hr-V", year: "2016", gear: "Automática", fuel: "Dual GNV", city: "Lima", at: "2026-12-25T20:00", ganaya: true },
  { id: 64121, name: "Audi A7", year: "2013", gear: "Automática", fuel: "Gasolina", city: "Lima", at: "2026-12-29T17:21", ganaya: false },
  { id: 63949, name: "Jeep Renegade", year: "2023", gear: "Mecánico", fuel: "Gasolina", city: "Lima", at: "2026-12-29T20:11", ganaya: true },
  { id: 64123, name: "Chevrolet Captiva", year: "2024", gear: "Mecánico", fuel: "Gasolina", city: "Lima", at: "2026-12-30T11:50", ganaya: false },
  { id: 64125, name: "Dodge Journey", year: "2017", gear: "Automática", fuel: "Gasolina", city: "Lima", at: "2026-12-30T11:50", ganaya: true },
];
const TOTAL = 10; // «10 ofertas» del lote en producción

const DAYS = ["Dom.", "Lun.", "Mar.", "Mié.", "Jue.", "Vie.", "Sáb."];
const two = (n: number) => String(n).padStart(2, "0");
/** Como producción: «Mañana 08:00 p. m.», «Sáb. 19 08:00 p. m.». Sin «ahora» (servidor), siempre el día. */
function cierre(iso: string, now: Date | null): string {
  const d = new Date(iso), h = d.getHours();
  const time = `${two(h % 12 || 12)}:${two(d.getMinutes())} ${h < 12 ? "a. m." : "p. m."}`;
  const t = now && new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  if (now && d.toDateString() === now.toDateString()) return `Hoy ${time}`;
  if (t && d.toDateString() === t.toDateString()) return `Mañana ${time}`;
  return `${DAYS[d.getDay()]} ${two(d.getDate())} ${time}`;
}
let clientNow: Date | null = null;
const noop = () => () => {};
const getNow = () => (clientNow ??= new Date());
const getServerNow = () => null;

const HEART = "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z";
function Like(): JSX.Element {
  const [on, setOn] = useState(false);
  return (
    <button type="button" className={`like-button like-button--md${on ? " like-button--active" : ""}`} aria-label="Marcar oferta como favorita" aria-pressed={on} onClick={() => setOn(!on)}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill={on ? "#fff" : "none"} stroke={on ? "none" : "var(--vmc-color-vault-600, oklch(0.38 0.2 285))"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={HEART} /></svg>
    </button>
  );
}
const STAR = <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" fill="currentColor" /></svg>;
const CAMERA = <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><circle cx="12" cy="13" r="3.2" fill="none" stroke="currentColor" strokeWidth="2" /></svg>;
const GEAR = <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;
const FUEL = <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15M4 20h11M14 9h2l2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3M7 8h5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const PIN = <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="10" r="2" fill="currentColor" /></svg>;
const CLOCK = <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 8v4l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;
const FILL = { position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" } as const;
const img = (id: number) => `/vendo-mi-carro/${id}.jpg`;

export default function VmcCarroGallery(): JSX.Element {
  const now = useSyncExternalStore(noop, getNow, getServerNow);
  const [top, ...rest] = OFFERS;
  return (
    <section className="offer-gallery" aria-label="Ofertas de Vendo Mi Carro">
      <header className="offer-gallery__head">
        <div className="offer-gallery__brand">
          <span className="offer-gallery__mark" aria-hidden="true"><img src="https://cdn.vmcsubastas.com/front/icons/vendo-mi-carro-home.png" alt="" className="offer-gallery__logo" /></span>
          <div className="offer-gallery__identity"><h2>Vendo Mi Carro</h2><p>{TOTAL} ofertas</p></div>
        </div>
        <a className="profile-link" href={`${VMC}/subascars.html`}>
          <span className="profile-link__label">Ver todo el lote</span>
          <span className="profile-link__icon-shell" aria-hidden="true"><svg className="profile-link__chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 11L10 8L6 5" /></svg></span>
        </a>
      </header>
      <div className="offer-gallery__body">
        <article className="offer-featured offer-featured--negotiable">
          <a className="offer-featured__hit" aria-label={`Ver detalle de ${top.name} ${top.year}`} href={`${VMC}/oferta/${top.id}`} />
          <div className="offer-featured__media">
            <img alt="" loading="lazy" decoding="async" className="object-cover" style={FILL} src={img(top.id)} />
            <span className="offer-featured__pills"><span className="offer-pill offer-pill--featured">{STAR}Destacado</span>{top.ganaya && <GanaYaBadge />}</span>
            <span className="offer-featured__count">{CAMERA}1/{top.photos}</span>
          </div>
          <div className="offer-featured__like"><Like /></div>
          <div className="offer-featured__body">
            <div><h3 className="offer-featured__name">{top.name}</h3><p className="offer-featured__year">{top.year}</p></div>
            <div className="offer-featured__chips"><span className="offer-featured__chip">{GEAR}{top.gear}</span><span className="offer-featured__chip">{FUEL}{top.fuel}</span></div>
            <div className="offer-featured__stats"><span>{PIN}{top.city}</span></div>
            <p className="offer-featured__time">{CLOCK}Cierra {cierre(top.at, now)}</p>
          </div>
          <span className="offer-featured__bar" aria-hidden="true" />
        </article>
        <ul className="offer-gallery__list">
          {rest.map((o) => (
            <li key={o.id}>
              <article className="offer-row">
                <a className="offer-row__hit" aria-label={`Ver detalle de ${o.name} ${o.year}`} href={`${VMC}/oferta/${o.id}`} />
                <span className="offer-row__thumb"><img alt="" loading="lazy" decoding="async" className="object-cover" style={FILL} src={img(o.id)} /></span>
                <div className="offer-row__like"><Like /></div>
                <div className="offer-row__main">
                  {o.ganaya && <GanaYaBadge />}
                  <h3 className="offer-row__title">{o.name} {o.year}</h3>
                  <p className="offer-row__meta">{o.gear} · {o.fuel}</p>
                  <p className="offer-row__foot">{o.city} · Cierra {cierre(o.at, now)}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      <style>{CSS}</style>
    </section>
  );
}

// CSS calculado del home en vivo (.offer-gallery, .offer-*, .profile-link, .like-button), 17/12/2026.
const CSS = `
.profile-link { border-radius: 4px; justify-content: flex-end; align-items: center; gap: 5px; min-width: 110px; height: 36px; text-decoration: none; display: inline-flex; }
.profile-link:focus-visible { outline-offset: 2px; outline: rgb(59, 23, 130) solid 2px; }
.profile-link__label { color: rgb(59, 23, 130); font-size: 14px; font-weight: 600; line-height: 16px; transition: color 0.15s cubic-bezier(0.3, 0, 0, 1); }
.profile-link:active .profile-link__label { color: rgb(153, 161, 175); }
.profile-link__icon-shell { background: linear-gradient(rgb(255, 255, 255), rgb(255, 255, 255)) padding-box padding-box, linear-gradient(135deg, rgb(255, 156, 59) 0%, rgb(239, 133, 46) 50%, rgb(190, 61, 0) 100%) border-box border-box; border: 1.5px solid rgba(0, 0, 0, 0); border-radius: 50%; flex-shrink: 0; justify-content: center; align-items: center; width: 24px; height: 24px; transition: transform 0.15s cubic-bezier(0.3, 0, 0, 1), background 0.15s cubic-bezier(0.3, 0, 0, 1), border-color 0.15s cubic-bezier(0.3, 0, 0, 1), box-shadow 0.15s cubic-bezier(0.3, 0, 0, 1); display: inline-flex; }
.profile-link:hover .profile-link__icon-shell { background: linear-gradient(135deg, rgb(255, 156, 59) 0%, rgb(239, 133, 46) 50%, rgb(190, 61, 0) 100%); border-color: rgba(0, 0, 0, 0); transform: translate(6px); box-shadow: rgba(0, 0, 0, 0.1) 0px 8px 16px; }
.profile-link:active .profile-link__icon-shell { background: linear-gradient(135deg, rgb(239, 133, 46) 0%, rgb(190, 61, 0) 50%, rgb(147, 66, 10) 100%); border-color: rgba(0, 0, 0, 0); transform: translate(6px); box-shadow: rgba(0, 0, 0, 0.1) 0px 8px 16px; }
.profile-link__chevron { stroke: rgb(239, 133, 46); stroke-width: 1.5px; fill: none; stroke-linecap: round; stroke-linejoin: round; width: 10px; height: 10px; transition: stroke 0.15s cubic-bezier(0.3, 0, 0, 1); }
.profile-link:hover .profile-link__chevron, .profile-link:active .profile-link__chevron { stroke: rgb(255, 255, 255); }
@media (prefers-reduced-motion: reduce){.profile-link__label, .profile-link__icon-shell, .profile-link__chevron { transition: none; }}
@media (prefers-reduced-motion: reduce){.profile-link:hover .profile-link__icon-shell, .profile-link:active .profile-link__icon-shell, .profile-link--lab:hover .profile-link__icon-shell, .profile-link--lab:active .profile-link__icon-shell { transform: none; }}
.profile-link--lab { gap: 10px; min-width: 0px; height: auto; padding: 4px; }
.profile-link--lab .profile-link__label { white-space: nowrap; font-size: 15px; font-weight: 600; line-height: 20px; }
.profile-link--lab .profile-link__icon-shell { color: rgb(239, 133, 46); background: 0px 0px; border: 0px; width: 16px; height: 16px; position: relative; }
.profile-link--lab .profile-link__icon-shell::before { content: ""; border-radius: inherit; pointer-events: none; background: linear-gradient(135deg, rgb(255, 156, 59) 0%, rgb(239, 133, 46) 40%, rgb(190, 61, 0) 100%); padding: 1.5px; position: absolute; inset: 0px; mask: linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) 0px 0px content-box exclude, linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) 0px 0px; }
.profile-link--lab .profile-link__chevron { z-index: 1; stroke: currentcolor; width: 16px; height: 16px; position: relative; }
.profile-link--lab:hover .profile-link__icon-shell, .profile-link--lab:active .profile-link__icon-shell { color: rgb(255, 255, 255); background: linear-gradient(90deg, rgb(255, 150, 57) 0%, rgb(239, 133, 46) 40%, rgb(190, 61, 0) 100%); transform: translateY(-1px); }
.profile-link--lab:hover .profile-link__icon-shell::before, .profile-link--lab:active .profile-link__icon-shell::before { opacity: 0; }
.profile-link--lab:active .profile-link__icon-shell { color: rgb(153, 161, 175); box-shadow: none; background: linear-gradient(90deg, rgb(178, 86, 20) 0%, rgb(147, 66, 10) 100%); transform: none; }
.like-button { cursor: pointer; box-sizing: border-box; background: rgb(255, 255, 255); border-width: medium; border-style: none; border-color: currentcolor; border-image: none; border-radius: 9999px; justify-content: center; align-items: center; transition: transform 0.2s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.25s, filter 0.25s, background 0.2s; display: inline-flex; position: relative; overflow: visible; transform: translateZ(0px); box-shadow: rgba(132, 96, 229, 0.14) 0px 2px 8px; }
.like-button::after { content: ""; border-radius: inherit; pointer-events: none; z-index: 0; background: linear-gradient(135deg, rgb(232, 221, 255) 0%, rgb(255, 255, 255) 40%, rgb(174, 142, 255) 75%, rgb(207, 186, 255) 100%); padding: 2px; position: absolute; inset: 0px; mask: linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) 0px 0px content-box exclude, linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) 0px 0px; }
.like-button::before { content: ""; pointer-events: none; z-index: 1; background: linear-gradient(rgba(255, 255, 255, 0.55) 0%, rgba(0, 0, 0, 0) 50%); border-radius: 9999px; position: absolute; inset: 0px; }
.like-button:hover:not(.like-button--disabled) { transform: scale(1.08) translateY(-2px); box-shadow: rgba(32, 0, 104, 0.22) 0px 10px 18px, rgba(32, 0, 104, 0.12) 0px 3px 6px; }
.like-button:active:not(.like-button--disabled) { transform: scale(0.92); }
.like-button:focus-visible { outline-offset: 3px; outline: rgb(132, 96, 229) solid 2px; }
.like-button svg { z-index: 2; position: relative; }
.like-button--sm { width: 24px; height: 24px; padding: 0px; }
.like-button--sm::after { padding: max(1px, 8.33%); }
.like-button--md::after { padding: max(1px, 6.25%); }
.like-button--md { width: 32px; height: 32px; padding: 0px; }
.like-button--lg::after { padding: max(1px, 5%); }
.like-button--lg { width: 40px; height: 40px; padding: 0px; }
.like-button--sm.like-button--active::after { padding: max(1px, 8.33%); }
.like-button--active { filter: drop-shadow(rgba(132, 96, 229, 0.35) 0px 3px 7px); background: linear-gradient(135deg, rgb(132, 96, 229) 0%, rgb(59, 23, 130) 100%); box-shadow: rgba(255, 255, 255, 0.22) 0px 1px inset; }
.like-button--active::after { background: linear-gradient(135deg, rgb(251, 196, 125) 0%, rgb(255, 255, 255) 40%, rgb(174, 142, 255) 75%, rgb(207, 186, 255) 100%); padding: max(1px, 6.25%); }
.like-button--active::before { background: linear-gradient(rgba(255, 255, 255, 0.18) 0%, rgba(0, 0, 0, 0) 50%); }
.like-button--pop svg { animation: 0.38s cubic-bezier(0.34, 1.56, 0.64, 1) 0s 1 normal none running like-button-heart-pop; }
.like-button--disabled { cursor: not-allowed; box-shadow: none; filter: drop-shadow(rgba(0, 0, 0, 0.1) 0px 8px 16px); pointer-events: none; background: rgb(255, 255, 255); }
.like-button--disabled::before, .like-button--disabled::after { display: none; }
@media (prefers-reduced-motion: reduce){.like-button, .like-button::before { transition: none; }}
@media (prefers-reduced-motion: reduce){.like-button--pop svg { animation: auto ease 0s 1 normal none running none; }}
.offer-gallery { box-sizing: border-box; width: 100%; font-family: var(--vmc-font-display), "Plus Jakarta Sans", sans-serif; background: rgb(255, 255, 255); border-radius: 16px; flex-direction: column; gap: 16px; padding-bottom: 16px; display: flex; overflow: hidden; box-shadow: rgba(0, 0, 0, 0.07) 0px 0px 16px 4px; container-type: inline-size; }
.offer-gallery__head { box-sizing: border-box; border-bottom: 1px solid rgb(232, 221, 255); flex: 0 0 auto; justify-content: space-between; align-items: center; gap: 16px; height: 68px; padding: 0px 24px; display: flex; }
.offer-gallery__brand { flex: 1 1 0%; align-items: center; gap: 14px; min-width: 0px; display: flex; overflow: hidden; }
.offer-gallery__identity { min-width: 0px; overflow: hidden; }
.offer-gallery__mark { color: rgb(59, 23, 130); background: rgb(255, 255, 255); border: 1px solid rgb(232, 221, 255); border-radius: 8px; flex: 0 0 auto; place-items: center; width: 56px; height: 44px; font-size: 14px; font-weight: 800; display: grid; overflow: hidden; }
.offer-gallery__logo { object-fit: contain; width: 48px; height: 32px; display: block; }
.offer-gallery__brand h2 { color: rgb(59, 23, 130); letter-spacing: -0.01em; text-overflow: ellipsis; text-transform: capitalize; white-space: nowrap; margin: 0px; font-size: 16px; font-weight: 700; line-height: 20px; overflow: hidden; }
.offer-gallery__brand p { color: rgb(107, 104, 120); text-overflow: ellipsis; white-space: nowrap; margin: 0px; font-size: 12px; line-height: 16.8px; overflow: hidden; }
.offer-gallery__body { grid-template-columns: minmax(0px, 292px) minmax(0px, 1fr); align-items: stretch; gap: 20px; min-width: 0px; padding: 0px 16px; display: grid; }
.offer-gallery__body--solo { grid-template-columns: minmax(0px, 292px); }
.offer-gallery__list { grid-template-columns: repeat(2, minmax(0px, 1fr)); column-gap: 20px; min-width: 0px; margin: 0px; padding: 0px; list-style: none; display: grid; }
.offer-gallery__list--single { grid-template-columns: minmax(0px, 1fr); }
.offer-featured { background: rgb(255, 255, 255); border: 1px solid rgb(233, 227, 255); border-radius: 16px; flex-direction: column; height: 100%; min-height: 360px; display: flex; position: relative; overflow: hidden; }
.offer-featured__hit, .offer-row__hit { z-index: 1; position: absolute; inset: 0px; }
.offer-featured__media { background: rgb(243, 239, 253); border-bottom-right-radius: 100% 44px; flex: 1 1 0%; min-height: 160px; position: relative; overflow: hidden; }
.offer-featured__media img { object-fit: cover; }
.offer-featured__pills { z-index: 2; gap: 4px; display: flex; position: absolute; top: 8px; left: 8px; }
.offer-pill svg { flex: 0 0 auto; width: 10px; height: 10px; }
.offer-gallery__head .profile-link { flex: 0 0 auto; gap: 10px; min-width: 0px; height: auto; padding: 4px; }
.offer-gallery__head .profile-link__label { white-space: nowrap; font-size: 15px; font-weight: 600; line-height: 20px; }
.offer-gallery__head .profile-link__icon-shell { color: rgb(239, 133, 46); background: 0px 0px; border: 0px; width: 16px; height: 16px; position: relative; }
.offer-gallery__head .profile-link__icon-shell::before { content: ""; border-radius: inherit; pointer-events: none; background: linear-gradient(135deg, rgb(255, 156, 59) 0%, rgb(239, 133, 46) 40%, rgb(190, 61, 0) 100%); padding: 1.5px; position: absolute; inset: 0px; mask: linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) 0px 0px content-box exclude, linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) 0px 0px; }
.offer-gallery__head .profile-link__chevron { z-index: 1; stroke: currentcolor; width: 16px; height: 16px; position: relative; }
.offer-gallery__head .profile-link:hover .profile-link__icon-shell, .offer-gallery__head .profile-link:active .profile-link__icon-shell { color: rgb(255, 255, 255); background: linear-gradient(90deg, rgb(255, 150, 57) 0%, rgb(239, 133, 46) 40%, rgb(190, 61, 0) 100%); transform: translateY(-1px); }
.offer-gallery__head .profile-link:hover .profile-link__icon-shell::before, .offer-gallery__head .profile-link:active .profile-link__icon-shell::before { opacity: 0; }
.offer-gallery__head .profile-link:active .profile-link__icon-shell { color: rgb(153, 161, 175); box-shadow: none; background: linear-gradient(90deg, rgb(178, 86, 20) 0%, rgb(147, 66, 10) 100%); transform: none; }
.offer-featured__like .like-button { width: 30px; height: 30px; }
.offer-row__like .like-button { width: 26px; height: 26px; }
.offer-featured__like .like-button svg, .offer-row__like .like-button svg { width: 15px; height: 15px; }
.offer-featured__like .like-button:not(.like-button--active):not(.like-button--disabled) svg path, .offer-row__like .like-button:not(.like-button--active):not(.like-button--disabled) svg path { fill: rgb(255, 255, 255); stroke: rgb(90, 53, 194); stroke-width: 2px; }
.offer-pill { color: rgb(255, 255, 255); letter-spacing: 0.07em; text-transform: uppercase; white-space: nowrap; border-radius: 999px; justify-self: start; align-items: center; gap: 5px; width: max-content; max-width: 100%; height: 18px; padding: 0px 8px 0px 6px; font-size: 9px; font-weight: 700; line-height: 1; display: inline-flex; box-shadow: rgba(0, 0, 0, 0.18) 0px 2px 6px; }
.offer-pill--featured { background: linear-gradient(135deg, rgb(132, 96, 229) 0%, rgb(59, 23, 130) 100%); }
.offer-pill--live { background: linear-gradient(135deg, rgb(255, 150, 57) 0%, rgb(239, 133, 46) 40%, rgb(190, 61, 0) 100%); }
.offer-pill--negotiable { background: linear-gradient(110deg, rgb(0, 169, 176) 0%, rgb(63, 127, 208) 45%, rgb(106, 53, 214) 100%); }
.offer-pill--upcoming { background: linear-gradient(135deg, rgb(132, 96, 229) 0%, rgb(59, 23, 130) 100%); }
.offer-pill--terminated { color: rgb(91, 91, 102); background: rgb(236, 236, 241); }
.offer-featured__like, .offer-row__like { z-index: 2; position: absolute; }
.offer-featured__like { top: 8px; right: 8px; }
.offer-featured__count { z-index: 2; color: rgb(255, 255, 255); background: rgba(16, 0, 48, 0.6); border-radius: 6px; align-items: center; gap: 4px; height: 20px; padding: 0px 7px; font-size: 10px; font-weight: 700; line-height: 1; display: inline-flex; position: absolute; bottom: 8px; left: 8px; }
.offer-featured__body { flex-direction: column; flex: 0 0 auto; gap: 8px; padding: 10px 10px 16px; display: flex; }
.offer-featured__name { color: rgb(27, 20, 66); text-overflow: ellipsis; white-space: nowrap; margin: 0px; font-size: 16px; font-weight: 800; line-height: 1.15; overflow: hidden; }
.offer-featured__year { color: rgb(107, 104, 128); margin: 2px 0px 0px; font-size: 11px; line-height: 1.2; }
.offer-featured__chips { flex-wrap: nowrap; gap: 4px; display: flex; }
.offer-featured__chip { color: rgb(63, 63, 74); white-space: nowrap; border: 1px solid rgb(227, 225, 236); border-radius: 8px; align-items: center; gap: 3px; padding: 4px 5px; font-size: 10px; line-height: 1; display: inline-flex; }
.offer-featured__chip svg, .offer-featured__stats svg, .offer-featured__time svg { flex: 0 0 auto; }
.offer-featured__stats { color: rgb(63, 63, 74); white-space: nowrap; grid-template-columns: 1fr 1fr; gap: 4px; font-size: 11px; line-height: 1.2; display: grid; }
.offer-featured__stats span, .offer-featured__time { align-items: center; gap: 4px; display: flex; }
.offer-featured__meta, .offer-featured__time { color: rgb(63, 63, 74); margin: 0px; font-size: 11px; font-weight: 400; line-height: 1.2; }
.offer-featured__price { align-items: center; gap: 8px; margin-top: 4px; display: flex; }
.offer-featured__price img { width: 28px; height: 30px; }
.offer-featured__price small { color: rgb(107, 104, 128); font-size: 11px; font-weight: 400; line-height: 1.2; display: block; }
.offer-featured__price b { color: rgb(76, 30, 188); white-space: nowrap; font-size: 18px; font-weight: 800; line-height: 1.1; display: block; }
.offer-featured__offer { color: rgb(0, 119, 122); align-items: center; gap: 6px; margin-top: 0px; font-size: 14px; font-weight: 800; display: inline-flex; }
.offer-featured__bar { background: linear-gradient(90deg, rgb(255, 150, 57), rgb(239, 106, 28)); height: 6px; }
.offer-featured--negotiable .offer-featured__bar { background: linear-gradient(110deg, rgb(0, 169, 176) 0%, rgb(63, 127, 208) 45%, rgb(106, 53, 214) 100%); }
.offer-featured--upcoming .offer-featured__bar { background: linear-gradient(90deg, rgb(132, 96, 229), rgb(59, 23, 130)); }
.offer-featured--terminated .offer-featured__bar { background: rgb(225, 227, 226); }
.offer-row { border-bottom: 1px solid rgb(239, 237, 245); grid-template-columns: 84px minmax(0px, 1fr); align-items: start; gap: 12px; padding: 10px 0px; display: grid; position: relative; }
.offer-gallery__list > li:nth-child(-n+2) .offer-row { padding-top: 0px; }
.offer-gallery__list > li:nth-last-child(-n+2) .offer-row { border-bottom: 0px; padding-bottom: 0px; }
.offer-gallery__list--single > li .offer-row { border-bottom: 1px solid rgb(239, 237, 245); padding-top: 10px; padding-bottom: 10px; }
.offer-gallery__list--single > li:first-child .offer-row { padding-top: 0px; }
.offer-gallery__list--single > li:last-child .offer-row { border-bottom: 0px; padding-bottom: 0px; }
.offer-row__thumb { background: rgb(243, 239, 253); border-radius: 12px; width: 84px; height: 84px; display: block; position: relative; overflow: hidden; }
.offer-row__thumb img { object-fit: cover; }
.offer-row__like { top: 14px; left: 54px; }
.offer-row__main { gap: 2px; min-width: 0px; display: grid; }
.offer-row__title { color: rgb(20, 17, 43); text-overflow: ellipsis; white-space: nowrap; margin: 3px 0px 0px; font-size: 13px; font-weight: 800; line-height: 1.2; overflow: hidden; }
.offer-row__price { color: rgb(76, 30, 188); letter-spacing: -0.01em; white-space: nowrap; flex-wrap: nowrap; align-items: center; width: max-content; max-width: 100%; margin-top: 2px; font-size: 14px; font-weight: 800; display: inline-flex; }
.offer-row__price img { flex: 0 0 auto; width: 16px; height: 17px; }
@container (max-width: 820px){.offer-gallery__body { grid-template-columns: minmax(0px, 240px) minmax(0px, 1fr); gap: 16px; }}
@container (max-width: 820px){.offer-gallery__list { column-gap: 16px; }}
.offer-row__offer { color: rgb(0, 119, 122); white-space: nowrap; margin-top: 2px; font-size: 13px; font-weight: 800; }
.offer-row__meta, .offer-row__foot { color: rgb(138, 135, 156); text-overflow: ellipsis; white-space: nowrap; font-size: 11px; font-weight: 600; overflow: hidden; }
.offer-row__foot { color: rgb(138, 135, 156); font-weight: 600; }
@media (max-width: 767px){.offer-gallery__head { height: auto; min-height: 68px; padding: 12px 16px; }}
@media (max-width: 767px){.offer-gallery__body, .offer-gallery__body--solo, .offer-gallery__list { grid-template-columns: minmax(0px, 1fr); }}
@media (max-width: 767px){.offer-gallery__list > li:nth-child(-n+2) .offer-row, .offer-gallery__list > li:nth-last-child(-n+2) .offer-row { border-bottom: 1px solid rgb(239, 237, 245); padding-top: 10px; padding-bottom: 10px; }}
@media (max-width: 767px){.offer-gallery__list > li:first-child .offer-row { padding-top: 0px; }}
@media (max-width: 767px){.offer-gallery__list > li:last-child .offer-row { border-bottom: 0px; padding-bottom: 0px; }}
.offer-featured { transition: transform 0.15s cubic-bezier(0.3, 0, 0, 1), box-shadow 0.15s cubic-bezier(0.3, 0, 0, 1); }
.offer-featured__media img, .offer-row__thumb img { transition: transform 0.3s; }
.offer-featured:hover { transform: translateY(-3px); box-shadow: lab(4.47253 54.5732 -62.8829 / 0.12) 0px 12px 20px; }
.offer-featured:has(.offer-featured__hit:focus-visible) { transform: translateY(-3px); box-shadow: lab(4.47253 54.5732 -62.8829 / 0.12) 0px 12px 20px; }
.offer-featured:hover .offer-featured__media img { transform: scale(1.04); }
.offer-featured:active { transform: translateY(-1px) scale(0.99); box-shadow: lab(4.47253 54.5732 -62.8829 / 0.1) 0px 4px 10px; }
.offer-row__title { transition: color 0.15s; }
.offer-row:hover .offer-row__thumb img { transform: scale(1.05); }
.offer-row:has(.offer-row__hit:focus-visible) .offer-row__thumb img { transform: scale(1.05); }
.offer-row:hover .offer-row__title { color: rgb(59, 23, 130); }
.offer-row:has(.offer-row__hit:focus-visible) .offer-row__title { color: rgb(59, 23, 130); }
.offer-row:active .offer-row__thumb img { transform: scale(0.97); }
.offer-featured__hit:focus-visible, .offer-row__hit:focus-visible { outline-offset: 2px; border-radius: 12px; outline: rgb(132, 96, 229) solid 2px; }
@media (prefers-reduced-motion: reduce){.offer-featured, .offer-featured__media img, .offer-row__thumb img { transition: none; }}
@media (prefers-reduced-motion: reduce){.offer-featured:hover, .offer-featured:active, .offer-featured:hover .offer-featured__media img, .offer-row:hover .offer-row__thumb img, .offer-row:active .offer-row__thumb img { transform: none; }}
@media (prefers-reduced-motion: reduce){.offer-featured:has(.offer-featured__hit:focus-visible) { transform: none; }}
@media (prefers-reduced-motion: reduce){.offer-row:has(.offer-row__hit:focus-visible) .offer-row__thumb img { transform: none; }}
/* VM_CSS pone text-wrap: balance a h2/h3 de la landing; aquí manda el nowrap + ellipsis de producción. */
.vm .offer-gallery :is(h2, h3) { text-wrap: nowrap; }
/* Ganá Ya (vmc-index-lab): las pills del destacado dejan libre el corazón y bajan de línea si no caben. */
.offer-featured__pills { right: 46px; flex-wrap: wrap; }
.offer-row__main .gy-badge { justify-self: start; }
` + GANAYA_BADGE_CSS;
