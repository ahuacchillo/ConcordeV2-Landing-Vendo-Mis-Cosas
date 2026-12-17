"use client";

/**
 * Vendo mi Carro · mix (17/12/2026, pedido de Fernando y Julio): la landing de vmcsubastas.com/landing-subascars recortada
 * para escanear, con carros reales al centro. Orden (patrón de eBay, Vinted y Kavak: pasos cortos arriba, tarifa y detalle abajo):
 * hero → franja con ¿Cómo funciona? (4 pasos) → carros publicados → pago único / 0% comisión + «Lo que debes saber» + video
 * → accesos → WhatsApp → FAQ → Centro de Ayuda.
 * Estructura y CSS de Vendo Mis Cosas 2 (VM_CSS). Tarjetas: las de producción (vmcsubastas.com/subascars.html, «pcard pcard--full»),
 * con su marcado y CSS copiados tal cual (PCARD_CSS): foto, nombre, año, corazón «like-button» y franja cian. Producción no muestra cierre ni precio en la tarjeta.
 * Copy de producción tal cual, salvo «auto» → «carro» (regla de copy VMC). Accesos y FAQ: los ya aprobados en SubasCars.
 */
import { useState } from "react";
import type { JSX } from "react";

import Button from "@/src/components/Button";
import GlassButton, { GLASS_CSS } from "@/src/components/GlassButton";
import { Vidrio, type Sec } from "@/src/components/Vidrio";
import LandingShell from "@/src/blocks/landing-shell/desktop/LandingShell";
import { VM_CSS } from "@/src/blocks/vendo-mis-cosas-2/desktop/VendoMisCosas2";

const VMC = "https://www.vmcsubastas.com";
const PUBLICAR = `${VMC}/zona/publicar`; // mismo destino que «¡Publica ahora!» en producción
const CDN = "https://cdn.vmcsubastas.com";
const HERO = `${CDN}/front/images/landing-subascars/hero-van.jpg`;
const WHATSAPP_PEOPLE = `${CDN}/services/assets/landing-subascars/whatsapp-people.png`;
const COIN = `${CDN}/services/assets/landing-subascars/coin-token.svg`;
const VIDEO = `${CDN}/front/assets/videos/vende-spot-v7.mp4`;
const VIDEO_POSTER = `${CDN}/front/images/landing-subascars/video-portada.jpg`;

// ¿Cómo funciona?: los cuatro pasos de producción, con íconos esmerilados (Vidrio) en vez de los SVG de línea.
const STEPS: { icon: Sec; label: string }[] = [
  { icon: "publicar", label: "Publicas" },
  { icon: "participaciones", label: "Usuarios ofertan" },
  { icon: "negociaciones", label: "Negocias" },
  { icon: "vender", label: "Tú vendes" },
];

const KNOW = ["Registras tu publicación en minutos", "Sin llamadas molestas ni regateos", "Aceptas, contrapropones o rechazas. ¡Tú tienes el control absoluto!"];

// Carros Negociable publicados en SubasCars (vmcsubastas.com/subascars.html, 17/12/2026), en el orden de producción (por cierre);
// se omite la moto (Yamaha FZ) y se muestran 8 (dos filas de 4). Nombres tal cual los escribe producción.
// Fotos copiadas a /public/vendo-mi-carro (las de producción vienen firmadas y caducan).
// ponytail: instantánea fija; con API, leer las publicaciones de SubasCars.
const OFFERS: { id: number; name: string; year: string }[] = [
  { id: 63794, name: "Hyundai Tucson", year: "2018" },
  { id: 64039, name: "Cupra Formentor", year: "2023" },
  { id: 63783, name: "Honda Hr-V", year: "2016" },
  { id: 64121, name: "Audi A7", year: "2013" },
  { id: 63949, name: "Jeep Renegade", year: "2023" },
  { id: 64123, name: "Chevrolet Captiva", year: "2024" },
  { id: 64125, name: "Dodge Journey", year: "2017" },
  { id: 63976, name: "Great Wall WINGLE 5 4X2", year: "2023" },
];

/** Tarjeta de producción («pcard pcard--full» Negociable): mismo marcado que vmcsubastas.com; el corazón alterna como allá. */
function ProdCard({ id, name, year }: { id: number; name: string; year: string }): JSX.Element {
  const [liked, setLiked] = useState(false);
  return (
    <article className="pcard pcard--full">
      <a className="pcard__hit-area" href={`${VMC}/oferta/${id}`}><span className="sr-only">Ver detalle de {name} {year}</span></a>
      <div className="pcard__image-link">
        <div className="pcard-image-stage pcard-image-stage--default">
          <img alt={`${name} ${year}`} loading="lazy" decoding="async" className="pcard-image pcard-image--default" src={`/vendo-mi-carro/${id}.jpg`} />
        </div>
      </div>
      <div className="pcard__body">
        <div className="pcard__title-group">
          <h3 className="pcard__name">{name}</h3>
          <p className="pcard__year">{year}</p>
        </div>
        <div className="pcard__price-row">
          <div />
          <div className="pcard__like-scale">
            <button type="button" className={`like-button like-button--md${liked ? " like-button--active" : ""}`} aria-label="Marcar oferta como favorita" aria-pressed={liked} onClick={() => setLiked(!liked)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill={liked ? "#fff" : "none"} stroke={liked ? "none" : "var(--vmc-color-vault-600, oklch(0.38 0.2 285))"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className="pcard__stripe pcard__stripe--negotiable" />
    </article>
  );
}

const USES = [
  { id: "valoriza", img: "/vendo-mis-cosas/vende-carro.jpg", href: `${VMC}/producto/valoriza`, title: <>¿Sabes cuánto vale<br />tu carro hoy?</>, text: <>Consulta gratis su<br />valor estimado</>, cta: "¡Valoriza ahora!", variant: "primary" as const },
  { id: "cosas", img: "/vendo-mis-cosas/publica.jpg", href: `${VMC}/producto/vendo-mis-cosas`, title: <>¿También quieres<br />vender tus cosas?</>, text: <>Publícalas en VMC y<br />recibe propuestas</>, cta: "Publicar", variant: "secondary" as const },
];

const FAQ: [string, string][] = [
  ["¿Cuánto cuesta publicar mi carro?", "Pagas una sola vez 25 SubasCoins. Tu publicación sigue activa hasta que vendas tu carro: sin cobros mensuales, sin renovaciones y sin comisiones. El 100% de la venta es tuyo."],
  ["¿Qué carros puedo publicar?", "Carros seminuevos de todas las marcas, modelos y años. Puedes publicar como particular o como empresa."],
  ["¿Puedo definir un valor mínimo para mi carro?", "Sí, tú defines tu expectativa de venta. Una vez publicado tu carro, los usuarios empiezan a enviarte propuestas."],
  ["¿Cómo recibo las propuestas?", "Entra a «Mis Negociaciones», sección «En Venta», y elige tu publicación. Ahí ves las propuestas recibidas y puedes aceptarlas, rechazarlas o hacer una contrapropuesta. Responde antes de 24 horas para que no expiren."],
  ["¿Cómo coordino con el comprador?", "Cuando aceptas una propuesta, VMC habilita SubasChat para que coordines directamente con el comprador."],
];

function Body({ id }: { id: "d" | "m" }): JSX.Element {
  const publicar = () => window.location.assign(PUBLICAR);
  return (
    <div className="vm vc">
      <section className="vm-hero" aria-label="Vendo mi Carro">
        <div className="vm-hero__photo"><img src={HERO} alt="" fetchPriority="high" /></div>
        <div className="vm-hero__copy">
          <h1>¡Publica tu carro y recibe propuestas hoy, <em>véndelo al mejor postor!</em></h1>
          <div className="vm-hero__actions">
            <Button variant="primary" className="vm-hero__cta" onClick={publicar}>¡Publica ahora!</Button>
          </div>
        </div>
      </section>

      {/* ── Franja sobre el hero: formato + los cuatro pasos (bloque «Formato de publicación / ¿Cómo funciona?» de producción). ── */}
      <div className="vm-proof vc-steps">
        <p className="vm-proof__brand"><strong>¿Cómo funciona?</strong><span>Negociable · Tu carro, tu precio, tu trato</span></p>
        <ol aria-label="Cómo funciona">
          {STEPS.map((s, i) => (
            <li key={s.label}><Vidrio s={s.icon} size={32} /><div><span>Paso {i + 1}</span><strong>{s.label}</strong></div></li>
          ))}
        </ol>
      </div>

      {/* ── Producto al centro: carros reales, cada uno con su cierre. ── */}
      <section className="vm-catalog vc-catalog" aria-labelledby={`vc-cars-${id}`}>
        <header className="vc-head">
          <div>
            <h2 id={`vc-cars-${id}`}>Carros publicados en SubasCars</h2>
            <p>Publicados por sus dueños. Reciben propuestas hasta su cierre.</p>
          </div>
          <a href={`${VMC}/subascars.html`}>Ver todos</a>
        </header>
        <div className="vm-catalog__grid">
          {OFFERS.map((o) => <ProdCard key={o.id} {...o} />)}
        </div>
      </section>

      {/* ── Pago único + video: bloque central de producción, sin el segundo titular. ── */}
      <section className="vm-card vm-center" aria-label="Cuánto cuesta publicar">
        <p className="vm-pill"><span>Sin Comisiones · Sin Intermediarios</span></p>
        <h2 className="vm-title">Un solo pago, <span>hasta que lo vendas</span></h2>
        <p className="vm-lead">Dile adiós a los pagos mensuales de publicación o comisiones por venta. Mantén tu seminuevo publicado el tiempo necesario hasta que lo vendas y <b>quédate con el 100% de tu dinero</b></p>
        <dl className="vc-coins">
          <div><dt>&gt;S&lt; 25</dt><dd>SubasCoins</dd></div>
          <img src={COIN} alt="" width={56} height={56} />
          <div><dt>0%</dt><dd>Comisiones</dd></div>
        </dl>
        <div className="vm-know">
          <article className="vm-know__card">
            <header><small>¿Sabes realmente cómo funciona una</small>Publicación en VMC?</header>
            <div>
              <p className="vm-label">Lo que debes saber</p>
              <ul>{KNOW.map((k) => <li key={k}>{k}</li>)}</ul>
            </div>
            <Button variant="primary" className="vc-know-cta" onClick={publicar}>¡Publica ahora!</Button>
          </article>
          <video className="vm-video" src={VIDEO} poster={VIDEO_POSTER} controls playsInline preload="none" aria-label="Video demo" />
        </div>
      </section>

      <section className="vm-use" aria-label="Más en VMC">
        <ul className="vm-use__opts">
          {USES.map((u) => (
            <li key={u.id}>
              <div>
                <img src={u.img} alt="" loading="lazy" />
                <span><strong>{u.title}</strong>{u.text}</span>
                <Button variant={u.variant} onClick={() => window.location.assign(u.href)}>{u.cta}</Button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="vm-whatsapp" aria-label="Canal oficial de WhatsApp">
        <i className="vm-whatsapp__glow vm-whatsapp__glow--left" aria-hidden />
        <i className="vm-whatsapp__glow vm-whatsapp__glow--right" aria-hidden />
        <i className="vm-whatsapp__glow vm-whatsapp__glow--orange" aria-hidden />
        <h2>¡Entérate primero de las <span>próximas ofertas!</span></h2>
        <a className="vm-whatsapp__cta" href="https://www.whatsapp.com/channel/0029Vb7eNWVBfxo0fKQeEa0y" target="_blank" rel="noopener noreferrer">
          ¡Únete a nuestro canal oficial de WhatsApp!
        </a>
        <img src={WHATSAPP_PEOPLE} alt="Personas revisando nuevas ofertas en VMC" width={189} height={282} />
      </section>

      <section className="vm-card vm-faq" aria-label="Preguntas frecuentes">
        <h2 className="vm-title">Preguntas frecuentes</h2>
        <div className="vm-faq__list">
          {FAQ.map(([q, a], i) => (
            <details key={q} name={`vc-faq-${id}`}>
              <summary><span>{i + 1}. {q}</span><i aria-hidden /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        {id === "d" ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "FAQPage",
          mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }) }} /> : null}
      </section>

      <section className="vm-help" aria-label="Centro de Ayuda">
        <div>
          <h2>Centro de Ayuda</h2>
          <p>Respuestas rápidas a todas tus dudas</p>
        </div>
        <GlassButton href={`${VMC}/centro-de-ayuda`}>Ir al Centro de Ayuda</GlassButton>
      </section>

      <style>{GLASS_CSS + VM_CSS + PCARD_CSS + VC_CSS}</style>
    </div>
  );
}

// CSS de la tarjeta copiado de vmcsubastas.com/subascars.html (reglas .pcard / .like-button calculadas, 17/12/2026).
const PCARD_CSS = `
.like-button { cursor: pointer; box-sizing: border-box; background: rgb(255, 255, 255); border-width: medium; border-style: none; border-color: currentcolor; border-image: none; border-radius: 9999px; justify-content: center; align-items: center; transition: transform 0.2s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.25s, filter 0.25s, background 0.2s; display: inline-flex; position: relative; overflow: visible; transform: translateZ(0px); box-shadow: rgba(132, 96, 229, 0.14) 0px 2px 8px; }
.like-button::after { content: ""; border-radius: inherit; pointer-events: none; z-index: 0; background: linear-gradient(135deg, rgb(232, 221, 255) 0%, rgb(255, 255, 255) 40%, rgb(174, 142, 255) 75%, rgb(207, 186, 255) 100%); padding: 2px; position: absolute; inset: 0px; mask: linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) 0px 0px content-box exclude, linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 0px) 0px 0px; }
.like-button::before { content: ""; pointer-events: none; z-index: 1; background: linear-gradient(rgba(255, 255, 255, 0.55) 0%, rgba(0, 0, 0, 0) 50%); border-radius: 9999px; position: absolute; inset: 0px; }
.like-button:focus-visible { outline-offset: 3px; outline: rgb(132, 96, 229) solid 2px; }
.like-button svg { z-index: 2; position: relative; }
.like-button--md::after { padding: max(1px, 6.25%); }
.like-button--md { width: 32px; height: 32px; padding: 0px; }
.like-button--active { filter: drop-shadow(rgba(132, 96, 229, 0.35) 0px 3px 7px); background: linear-gradient(135deg, rgb(132, 96, 229) 0%, rgb(59, 23, 130) 100%); box-shadow: rgba(255, 255, 255, 0.22) 0px 1px inset; }
.like-button--active::after { background: linear-gradient(135deg, rgb(251, 196, 125) 0%, rgb(255, 255, 255) 40%, rgb(174, 142, 255) 75%, rgb(207, 186, 255) 100%); padding: max(1px, 6.25%); }
.like-button--active::before { background: linear-gradient(rgba(255, 255, 255, 0.18) 0%, rgba(0, 0, 0, 0) 50%); }
@media (prefers-reduced-motion: reduce){.like-button, .like-button::before { transition: none; }}
.pcard { cursor: pointer; transition: transform 0.15s cubic-bezier(0.3, 0, 0, 1), box-shadow 0.15s cubic-bezier(0.3, 0, 0, 1); position: relative; }
.pcard__hit-area { z-index: 1; border-radius: inherit; position: absolute; inset: 0px; }
.pcard--full { --pcard-base: 170; aspect-ratio: 170 / 232; background: rgb(255, 255, 255); border-radius: 8px; flex-direction: column; width: 100%; min-width: 0px; height: auto; display: flex; overflow: visible; box-shadow: rgba(0, 0, 0, 0.14) 0px 0px 16px; container-type: inline-size; }
.pcard--full .pcard__image-link { border-radius: 8px 8px 0px 0px; flex: 0 0 48.276%; width: 100%; min-height: 0px; display: block; position: relative; overflow: hidden; }
.pcard--full .pcard__body { gap: calc(100cqw * 20 / var(--pcard-base)); min-height: 0px; padding: calc(100cqw * 12 / var(--pcard-base)) calc(100cqw * 10 / var(--pcard-base)) calc(100cqw * 6 / var(--pcard-base)); flex-direction: column; flex: 1 1 auto; display: flex; position: relative; overflow: visible; }
.pcard--full .pcard__title-group { gap: calc(100cqw * 2 / var(--pcard-base)); flex-direction: column; min-width: 0px; display: flex; }
.pcard--full .pcard__name { text-overflow: ellipsis; white-space: nowrap; font-size: calc(100cqw * 16 / var(--pcard-base)); font-weight: 600; line-height: calc(100cqw * 20 / var(--pcard-base)); color: rgb(76, 30, 188); margin: 0px; overflow: hidden; }
.pcard--full .pcard__year { font-size: calc(100cqw * 12 / var(--pcard-base)); font-weight: 400; line-height: calc(100cqw * 16 / var(--pcard-base)); color: rgb(25, 28, 28); }
.pcard--full .pcard__price-row { justify-content: space-between; align-items: center; margin-top: auto; display: flex; position: relative; overflow: visible; }
.pcard__like-scale { z-index: 2; width: calc(100cqw * 32 / var(--pcard-base)); height: calc(100cqw * 32 / var(--pcard-base)); flex-shrink: 0; position: relative; overflow: visible; }
.pcard__like-scale .like-button { width: 100%; height: 100%; padding: 0px; overflow: visible; }
.pcard__like-scale .like-button--md::after, .pcard__like-scale .like-button--active::after { padding: max(1px, 6.25%); }
.pcard__like-scale .like-button svg { width: 43.75%; min-width: 10px; height: 43.75%; min-height: 10px; }
.pcard--full .pcard__stripe { z-index: 0; width: 100%; min-height: calc(100cqw * 8 / var(--pcard-base)); border-radius: 0px 0px 8px 8px; flex: 0 0 3.448%; position: relative; }
.pcard__stripe--live { background: linear-gradient(172deg, rgb(255, 150, 57) 0%, rgb(239, 133, 46) 50%, rgb(190, 61, 0) 100%); }
.pcard__stripe--negotiable { background: linear-gradient(90deg, rgb(0, 237, 238) 0%, rgb(0, 210, 211) 50%, rgb(0, 149, 151) 100%); }
.pcard-image-stage { pointer-events: none; position: absolute; overflow: hidden; }
.pcard-image-stage--default { width: 129.41%; height: 110.71%; top: -5.36%; left: -13.53%; }
.pcard-image { object-fit: cover; max-width: none; position: absolute; }
.pcard-image--default { width: 100% !important; height: 100.2% !important; inset: 3.81% auto auto 0px !important; }
.like-button:hover:not(.like-button--disabled) { transform: scale(1.08) translateY(-2px); box-shadow: rgba(32, 0, 104, 0.22) 0px 10px 18px, rgba(32, 0, 104, 0.12) 0px 3px 6px; }
.like-button:active:not(.like-button--disabled) { transform: scale(0.92); }
.pcard:hover:not(.pcard--disabled) { transform: translateY(-3px); box-shadow: lab(4.47253 54.5732 -62.8829 / 0.12) 0px 12px 20px; }
`;

const VC_CSS = `
.vc .vm-hero h1 { max-width: 20ch; }
.vc .vm-hero__photo img { object-position: 60% 40%; }

/* Franja de pasos: misma tarjeta de vidrio de los beneficios, con 4 columnas. «Negociable» en el cian de producción. */
.vc-steps .vm-proof__brand span { color: #009699; }
.vc-steps ol { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; }
.vc-steps li { display: flex; align-items: center; gap: 12px; padding: 0 16px; min-width: 0; }
.vc-steps li + li { border-left: 1px solid #E4DCF8; }
.vc-steps li span { display: block; font-size: 12px; line-height: 16px; color: var(--muted); }
.vc-steps li strong { display: block; font-size: 15px; line-height: 20px; font-weight: 800; color: var(--v700); }

/* Grilla de producción: 4 columnas en escritorio, 2 en celular, gap 16 (grid-cols-2 gap-4 md:grid-cols-4). */
.vc .vm-catalog__grid { gap: 16px; }
.vc .pcard h3, .vc .pcard p { margin: 0; }
.vc .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
.vc-catalog { display: grid; gap: 20px; }
.vc-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; }
.vc-head h2 { margin: 0; font-size: 24px; line-height: 30px; font-weight: 800; letter-spacing: -0.03em; color: var(--v700); }
.vc-head p { margin: 4px 0 0; font-size: 14px; line-height: 20px; color: var(--muted); }
.vc-head a { flex: none; display: inline-flex; align-items: center; height: 40px; padding: 0 20px; border-radius: 999px; border: 1.5px solid #CDBDF5;
  font-size: 14px; font-weight: 700; color: var(--v700); text-decoration: none; transition: background-color 200ms var(--ease), color 200ms, border-color 200ms; }
.vc-head a:hover { background: var(--v700); border-color: var(--v700); color: #fff; }
.vc-head a:focus-visible { outline: 2px solid var(--v500); outline-offset: 2px; }

/* Pago único: medidas de producción (cifras con degradado, moneda al centro, video de 280 con borde #3B1782). */
.vc .vm-center { padding: 40px 32px; gap: 12px; }
.vc .vm-center .vm-lead { max-width: 62ch; }
.vc-coins { display: flex; align-items: center; gap: 24px; margin: 4px 0 8px; }
.vc-coins div { display: grid; justify-items: center; gap: 4px; }
.vc-coins dt { font-size: 32px; line-height: 38px; font-weight: 800; letter-spacing: -0.03em; background: linear-gradient(100deg, #6E4BD7 0%, #735BE3 50%, #3AB7D1 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.vc-coins dd { margin: 0; font-size: 16px; font-weight: 800; background: linear-gradient(193deg, #AE8EFF 0%, #5A35C2 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.vc .vm-know { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); max-width: 760px; align-items: stretch; }
.vc .vm-know__card .vc-know-cta { align-self: center; margin: 0 16px 16px; height: 44px; padding: 0 28px; font-size: 14px; }
.vc .vm-know__card li { border-color: transparent; background: rgba(255,255,255,0.08) padding-box, linear-gradient(164deg, #CFBAFF 0%, #FFFFFF 16%, #AE8EFF 84%, #CFBAFF 100%) border-box; }
.vc .vm-know__card li::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='m7.5 12 3 3 6-7' fill='none' stroke='white' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"), linear-gradient(135deg, #ED8936 0%, #ED8936 40%, #8460E5 100%); }
.vc .vm-video { width: 100%; height: 100%; min-height: 280px; contain: size; aspect-ratio: auto; object-fit: cover; border: 1px solid #3B1782; border-radius: 16px; box-shadow: 0 0 16px 4px rgba(0,0,0,0.1); }

/* Sidebar abierto (columna de 798): 3 tarjetas por fila y pasos en 2×2. */
@media (min-width: 1024px) { @container vm (max-width: 879px) {
  .vc .vm-catalog__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .vc-steps li { padding: 0 10px; gap: 8px; }
} }
@media (max-width: 1023px) {
  .vc-steps .vm-proof__brand { display: block; }
  .vc-steps ol { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .vc-steps li { padding: 10px 8px; gap: 8px; }
  .vc-steps li > div { min-width: 0; }
  .vc-steps li strong { font-size: 14px; line-height: 18px; white-space: normal; }
  .vc-steps li + li { border-left: 0; }
  .vc-steps li:nth-child(even) { border-left: 1px solid #E4DCF8; }
  .vc-steps li:nth-child(n+3) { border-top: 1px solid #E4DCF8; }
  .vc-head { flex-direction: column; align-items: flex-start; gap: 12px; }
  .vc-head h2 { font-size: 20px; line-height: 26px; }
  /* Celular: 6 carros bastan para decidir; el resto está en «Ver todos». */
  .vc .vm-catalog__grid { gap: 16px; }
  .vc .vm-catalog__grid > :nth-child(n+7) { display: none; }
  .vc .vm-center { padding: 32px 16px; }
  .vc .vm-know { grid-template-columns: minmax(0, 1fr); }
  .vc .vm-video { height: 480px; }
  .vc .vm-center .vm-know__card .vc-know-cta { width: auto; }
  .vc-coins { gap: 14px; }
  .vc-coins dt { font-size: 26px; line-height: 32px; }
}
@media (prefers-reduced-motion: reduce) { .vc-head a { transition: none; } }
`;

export default function VendoMiCarroMix(): JSX.Element {
  return <LandingShell body={(id) => <Body id={id} />} />;
}
