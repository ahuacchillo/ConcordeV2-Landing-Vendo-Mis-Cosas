import type { JSX } from "react";

import { LANDING_FONT_CLASS } from "@/app/blocks/_components/landingFonts";
import VendoMisCosas2 from "@/src/blocks/vendo-mis-cosas-2/desktop/VendoMisCosas2";
import type { CierreVariant } from "@/src/blocks/vendo-mis-cosas-2/desktop/CierreTile";

export const metadata = { title: "Vendo Mis Cosas 2 · VMC Subastas" };

/**
 * Ruta de trabajo para la siguiente versión de la landing.
 * La landing vigente permanece en /blocks/vendo-mis-cosas/embed.
 */
export default async function VendoMisCosas2EmbedPage({ searchParams }: { searchParams: Promise<{ cierre?: string }> }): Promise<JSX.Element> {
  const { cierre } = await searchParams;
  const variant: CierreVariant | null = cierre === "a" || cierre === "b" || cierre === "c" ? cierre : null;
  return <div className={LANDING_FONT_CLASS}><VendoMisCosas2 cierre={variant} /></div>;
}
