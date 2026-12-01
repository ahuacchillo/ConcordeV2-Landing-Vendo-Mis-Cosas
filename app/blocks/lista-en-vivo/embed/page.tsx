import type { JSX } from "react";
import ListaEnVivo from "@/src/blocks/lista-en-vivo/desktop/ListaEnVivo";
import type { TileVariant } from "@/src/blocks/lista-en-vivo/desktop/OfertaTile";
import { LANDING_FONT_CLASS } from "@/app/blocks/_components/landingFonts";

export const metadata = { title: "Subastas de autos en vivo · VMC Subastas" };

/** /blocks/lista-en-vivo/embed — listado de ofertas En vivo en un solo grid; ?card=a|b|c muestra las propuestas de tarjeta. */
export default async function ListaEnVivoEmbedPage({ searchParams }: { searchParams: Promise<{ card?: string }> }): Promise<JSX.Element> {
  const { card } = await searchParams;
  const variant: TileVariant | null = card === "a" || card === "b" || card === "c" ? card : null;
  return <div className={LANDING_FONT_CLASS}><ListaEnVivo card={variant} /></div>;
}
