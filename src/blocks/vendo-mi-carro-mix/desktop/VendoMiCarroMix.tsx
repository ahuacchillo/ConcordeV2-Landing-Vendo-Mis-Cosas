"use client";

/**
 * Vendo mi Carro · mix (17/12/2026, pedido de Fernando y Julio): la landing de vmcsubastas.com/landing-subascars recortada
 * para escanear, con carros reales al centro. Orden (patrón de eBay, Vinted y Kavak: pasos cortos arriba, tarifa y detalle abajo):
 * hero → franja con ¿Cómo funciona? (4 pasos) → carros publicados → pago único / 0% comisión + «Lo que debes saber» + video
 * → accesos → WhatsApp → FAQ → Centro de Ayuda.
 * Estructura y CSS de Vendo Mis Cosas 2 (VM_CSS). Carros: bloque «Vendo Mi Carro» del home de producción (VmcCarroGallery).
 * Copy de producción tal cual, salvo «auto» → «carro» (regla de copy VMC). Accesos y FAQ: los ya aprobados en SubasCars.
 */
import type { JSX } from "react";

import Button from "@/src/components/Button";
import GlassButton, { GLASS_CSS } from "@/src/components/GlassButton";
import { Vidrio, type Sec } from "@/src/components/Vidrio";
import LandingShell from "@/src/blocks/landing-shell/desktop/LandingShell";
import { VM_CSS } from "@/src/blocks/vendo-mis-cosas-2/desktop/VendoMisCosas2";
import VmcCarroGallery from "./VmcCarroGallery";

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

const KNOW = ["Registras tu publicación en minutos", "Negocias por propuestas, con reglas claras: 24 horas para responder cada una", "Aceptas, contrapropones o rechazas. ¡Tú tienes el control absoluto!"];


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

      {/* ── Producto al centro: bloque «Vendo Mi Carro» del home de producción, con sus carros reales. ── */}
      <VmcCarroGallery />

      {/* ── Pago único + video: bloque central de producción, sin el segundo titular. ── */}
      <section className="vm-card vm-center" aria-label="Cuánto cuesta publicar">
        <p className="vm-pill"><span>Sin comisiones · Negocias directo</span></p>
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

      <style>{GLASS_CSS + VM_CSS + VC_CSS}</style>
    </div>
  );
}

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

/* Sidebar abierto (columna de 798): pasos más juntos. */
@media (min-width: 1024px) { @container vm (max-width: 879px) {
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
  .vc .vm-center { padding: 32px 16px; }
  .vc .vm-know { grid-template-columns: minmax(0, 1fr); }
  .vc .vm-video { height: 480px; }
  .vc .vm-center .vm-know__card .vc-know-cta { width: auto; }
  .vc-coins { gap: 14px; }
  .vc-coins dt { font-size: 26px; line-height: 32px; }
}

/* Movimiento: los pasos están en el primer pantallazo, así que entran por tiempo al cargar (escalonados);
   la moneda gira y las cifras suben al entrar en pantalla (scroll-driven). Con movimiento reducido: estático. */
@keyframes vc-rise { from { opacity: 0; transform: translateY(12px); } }
@keyframes vc-coin { from { opacity: 0; transform: perspective(400px) rotateY(-540deg) scale(0.6); } }
@media (prefers-reduced-motion: no-preference) {
  .vc-steps li { animation: vc-rise 520ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
  .vc-steps li:nth-child(1) { animation-delay: 160ms; }
  .vc-steps li:nth-child(2) { animation-delay: 240ms; }
  .vc-steps li:nth-child(3) { animation-delay: 320ms; }
  .vc-steps li:nth-child(4) { animation-delay: 400ms; }
  @supports (animation-timeline: view()) {
    .vc-coins img { animation: vc-coin linear both; animation-timeline: view(); animation-range: entry 40% cover 45%; }
    .vc-coins div { animation: vc-rise linear both; animation-timeline: view(); animation-range: entry 20% cover 30%; }
    .vc-coins div:last-of-type { animation-range: entry 50% cover 40%; }
  }
}

/* Toda la landing habla igual: cada bloque aparece y sube 12px al entrar en pantalla (scroll-driven, sin JS);
   el hero y la franja entran al cargar. Sin soporte o con movimiento reducido: todo estático. */
@keyframes vm-soft { from { opacity: 0; transform: translateY(12px); } }
@media (prefers-reduced-motion: no-preference) {
  .vm-hero__copy { animation: vm-soft 640ms var(--ease) 80ms both; }
  .vm-proof:not(.vc-steps) { animation: vm-soft 640ms var(--ease) 200ms both; }
  @supports (animation-timeline: view()) {
    .vm > section:not(.vm-hero):not(.vm-steps) { animation: vm-soft linear both; animation-timeline: view(); animation-range: entry 0% entry 40%; }
  }
}
`;

export default function VendoMiCarroMix(): JSX.Element {
  return <LandingShell body={(id) => <Body id={id} />} />;
}
