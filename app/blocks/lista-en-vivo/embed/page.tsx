import type { JSX } from "react";
import ListaEnVivo from "@/src/blocks/lista-en-vivo/desktop/ListaEnVivo";
import { LANDING_FONT_CLASS } from "@/app/blocks/_components/landingFonts";

export const metadata = { title: "Subastas de autos en vivo · VMC Subastas" };

/** /blocks/lista-en-vivo/embed — listado de ofertas En vivo en un solo grid (propuesta sobre /en-vivo.html). */
export default function ListaEnVivoEmbedPage(): JSX.Element {
  return <div className={LANDING_FONT_CLASS}><ListaEnVivo /></div>;
}
