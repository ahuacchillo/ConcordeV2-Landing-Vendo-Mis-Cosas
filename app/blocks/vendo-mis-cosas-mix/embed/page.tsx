import type { JSX } from "react";

import { LANDING_FONT_CLASS } from "@/app/blocks/_components/landingFonts";
import VendoMisCosasMix from "@/src/blocks/vendo-mis-cosas-mix/desktop/VendoMisCosasMix";

export const metadata = { title: "Vendo Mis Cosas (mix) · VMC Subastas" };

/** Propuesta para Fernando: Vendo Mis Cosas 2 + lo mínimo de Vendo mi Carro que explica la publicación. */
export default function VendoMisCosasMixEmbedPage(): JSX.Element {
  return <div className={LANDING_FONT_CLASS}><VendoMisCosasMix /></div>;
}
