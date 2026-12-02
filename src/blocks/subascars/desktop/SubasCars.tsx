"use client";

/**
 * Landing SubasCars, versión breve (02/12/2026). Reemplazo propuesto de vmcsubastas.com/landing-subascars.
 * Misma estructura y CSS que Vendo Mis Cosas 2 (VM_CSS, clases .vm-*): hero → franja de beneficios → carros publicados
 * → accesos de vendedor (.vm-use) → canal de WhatsApp → preguntas frecuentes → Centro de Ayuda. Solo se agrega .sc- para la cabecera del catálogo.
 * Tarjetas: CierreTile del catálogo de Vendo Mis Cosas (sello de cierre sobre la foto, LikeButton de Concorde) con la barra
 * cian de Negociable (como Vendo Mis Cosas) y, bajo el nombre, lo que producción muestra por carro: año y formato Negociable (sin precio).
 * Contenido de negocio tomado de la landing en producción (25 SubasCoins, 0% comisiones, FAQ); nada inventado.
 */
import { useSyncExternalStore } from "react";
import type { JSX } from "react";

import Button from "@/src/components/Button";
import GlassButton, { GLASS_CSS } from "@/src/components/GlassButton";
import { Vidrio, type Sec } from "@/src/components/Vidrio";
import LandingShell from "@/src/blocks/landing-shell/desktop/LandingShell";
import CierreTile from "@/src/blocks/vendo-mis-cosas-2/desktop/CierreTile";
import { VM_CSS } from "@/src/blocks/vendo-mis-cosas-2/desktop/VendoMisCosas2";
export { SUBASCARS_WIDTH, SUBASCARS_HEIGHT, SUBASCARS_MOBILE_WIDTH, SUBASCARS_MOBILE_HEIGHT } from "./dimensions";

const VMC = "https://www.vmcsubastas.com";
const PUBLICAR = `${VMC}/zona/publicar`; // mismo destino que «¡Publica ahora!» en producción
const HERO = "https://cdn.vmcsubastas.com/front/images/landing-subascars/hero-van.jpg";
const WHATSAPP_PEOPLE = "https://cdn.vmcsubastas.com/services/assets/landing-subascars/whatsapp-people.png";

const PERKS: { icon: Sec; title: string; text: string }[] = [
  { icon: "precio", title: "25 SubasCoins", text: "Un solo pago hasta que lo vendas" },
  { icon: "billetera", title: "0% comisiones", text: "El 100% de la venta es tuyo" },
  { icon: "negociaciones", title: "Tú decides", text: "Aceptas, contrapropones o rechazas" },
];

// Carros publicados en SubasCars (vmcsubastas.com/subascars.html, 02/12/2026), ordenados por cierre; todos cierran 8:00 p. m.
// Se omite la Yamaha FZ 2016 (moto) y se muestran 12: filas completas con 4 y 3 columnas; el resto está en «Ver todos».
// Fotos copiadas a /public/subascars (las de producción vienen firmadas y caducan).
// ponytail: instantánea fija; con API, leer las publicaciones de SubasCars y su fecha de cierre.
const CARS: [number, string, string, string][] = [
  [63780, "Buick Skylark", "1969", "jue. 03 dic."],
  [63781, "Kia Rio", "2016", "jue. 03 dic."],
  [63798, "Renault Kwid", "2023", "jue. 03 dic."],
  [63783, "Honda HR-V", "2016", "jue. 03 dic."],
  [63779, "Great Wall Wingle", "2014", "jue. 03 dic."],
  [63836, "DFSK Glory", "2020", "mar. 08 dic."],
  [63803, "Dodge Journey", "2017", "mar. 08 dic."],
  [63844, "JMC Boarding", "2016", "mar. 08 dic."],
  [63806, "JAC Refine", "2022", "mar. 08 dic."],
  [63791, "Peugeot 2008", "2022", "mar. 08 dic."],
  [63805, "Volkswagen Gol", "2016", "mar. 08 dic."],
  [63949, "Jeep Renegade", "2023", "mar. 08 dic."],
];
const MONTHS: Record<string, number> = { dic: 11 };
// «jue. 03 dic.» → 03/12/2026 8:00 p. m. ponytail: solo diciembre 2026 (la instantánea); con API, usar la fecha de cierre real.
const OFFERS = CARS.map(([id, name, year, day]) => {
  const [, dd, mm] = day.replace(/\./g, "").split(" ");
  return { id, name, year, img: `/subascars/${id}.jpg`, at: new Date(2026, MONTHS[mm], Number(dd), 20, 0) };
});

// «Ahora» del navegador, fijo por carga (null en el servidor: evita desajustes de hidratación), como en Vendo Mis Cosas 2.
let clientNow: Date | null = null;
const noop = () => () => {};
const getNow = () => (clientNow ??= new Date());
const getServerNow = () => null;

// Bajo el catálogo: mismo .vm-use de Vendo Mis Cosas 2, con accesos a OTROS productos de VMC (toda la página ya es «vende tu carro»).
// Valoriza usa el texto aprobado de vmcsubastas.com/producto/valoriza (título, inicio de la bajada y botón); fotos de ese bloque (/public/vendo-mis-cosas).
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

function SubasCarsBody({ id }: { id: "d" | "m" }): JSX.Element {
  const publicar = () => window.location.assign(PUBLICAR);
  const now = useSyncExternalStore(noop, getNow, getServerNow);
  return (
    <div className="vm sc">
      <section className="vm-hero" aria-label="SubasCars">
        <div className="vm-hero__photo"><img src={HERO} alt="" fetchPriority="high" /></div>
        <div className="vm-hero__copy">
          <h1>Publica tu carro y <em>véndelo al mejor postor</em></h1>
          <p>Recibe propuestas de compradores verificados y vende bajo tus propios términos.</p>
          <div className="vm-hero__actions">
            <Button variant="primary" className="vm-hero__cta" onClick={publicar}>¡Publica ahora!</Button>
          </div>
        </div>
      </section>
      <div className="vm-proof">
        <p className="vm-proof__brand"><strong>SubasCars</strong><span>Tu carro, tu precio, tu trato</span></p>
        <ul aria-label="Por qué publicar en SubasCars">
          {PERKS.map((p) => (
            <li key={p.title}><Vidrio s={p.icon} size={32} /><div><strong>{p.title}</strong><span>{p.text}</span></div></li>
          ))}
        </ul>
      </div>

      {/* ── Producto al centro: cada carro es independiente, con su día y hora de cierre. ── */}
      <section className="vm-catalog sc-catalog" aria-labelledby={`sc-cars-${id}`}>
        <header className="sc-head">
          <div>
            <h2 id={`sc-cars-${id}`}>Carros publicados en SubasCars</h2>
            <p>Publicados por sus dueños. Reciben propuestas hasta su cierre.</p>
          </div>
          <a href={`${VMC}/subascars.html`}>Ver todos</a>
        </header>
        <div className="vm-catalog__grid">
          {OFFERS.map((o) => (
            <CierreTile key={o.id} name={o.name} image={o.img} alt={`${o.name} ${o.year}`} at={now && o.at} now={now} href={`${VMC}/oferta/${o.id}`}>
              <p className="sc-meta"><span>{o.year}</span><span className="sc-neg">Negociable</span></p>
            </CierreTile>
          ))}
        </div>
      </section>

      <section className="vm-use" aria-label="Vende en VMC">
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
            <details key={q} name={`sc-faq-${id}`}>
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

      <style>{GLASS_CSS + VM_CSS + SC_CSS}</style>
    </div>
  );
}

const SC_CSS = `
/* Tarjeta de Vendo Mis Cosas tal cual (barra cian de Negociable); solo se agrega año + Negociable bajo el nombre. */
.sc .ct-name { min-height: 0; -webkit-line-clamp: 1; }
.sc-meta { display: flex; align-items: center; gap: 8px; margin: 6px 0 0; font-size: 13px; line-height: 18px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.sc-neg { padding: 2px 8px; border-radius: 999px; font-size: 11px; line-height: 16px; font-weight: 700; color: var(--v700); background: var(--lav); }
.sc-catalog { display: grid; gap: 20px; }
.sc-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; }
.sc-head h2 { margin: 0; font-size: 24px; line-height: 30px; font-weight: 800; letter-spacing: -0.03em; color: var(--v700); }
.sc-head p { margin: 4px 0 0; font-size: 14px; line-height: 20px; color: var(--muted); }
.sc-head a { flex: none; display: inline-flex; align-items: center; height: 40px; padding: 0 20px; border-radius: 999px; border: 1.5px solid #CDBDF5;
  font-size: 14px; font-weight: 700; color: var(--v700); text-decoration: none; transition: background-color 200ms var(--ease), color 200ms, border-color 200ms; }
.sc-head a:hover { background: var(--v700); border-color: var(--v700); color: #fff; }
.sc-head a:focus-visible { outline: 2px solid var(--v500); outline-offset: 2px; }
.sc .vm-hero h1 { max-width: 19ch; }
.sc .vm-hero__photo img { object-position: 60% 40%; }
/* Sidebar abierto (columna de 798): 3 tarjetas por fila para que nombre y «Haz tu propuesta» no se aprieten. */
@media (min-width: 1024px) { @container vm (max-width: 879px) { .sc .vm-catalog__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } } }
@media (max-width: 1023px) {
  .sc-head { flex-direction: column; align-items: flex-start; gap: 12px; }
  .sc-head h2 { font-size: 20px; line-height: 26px; }
  /* Celular: 6 carros bastan para decidir; el resto está en «Ver todos». */
  .sc .vm-catalog__grid > :nth-child(n+7) { display: none; }
}
@media (prefers-reduced-motion: reduce) { .sc-head a { transition: none; } }
`;

export default function SubasCars(): JSX.Element {
  return <LandingShell body={(id) => <SubasCarsBody id={id} />} />;
}
