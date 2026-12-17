import type { JSX } from "react";

import { LANDING_FONT_CLASS } from "@/app/blocks/_components/landingFonts";
import VendoMiCarroMix from "@/src/blocks/vendo-mi-carro-mix/desktop/VendoMiCarroMix";

export const metadata = { title: "Vendo mi Carro (mix) · VMC Subastas" };

/** /blocks/vendo-mi-carro-mix/embed — Vendo mi Carro con carros reales al centro (pedido de Fernando, 17/12/2026). */
export default function VendoMiCarroMixEmbedPage(): JSX.Element {
  return <div className={LANDING_FONT_CLASS}><VendoMiCarroMix /></div>;
}
