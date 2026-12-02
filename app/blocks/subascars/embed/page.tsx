import type { JSX } from "react";

import { LANDING_FONT_CLASS } from "@/app/blocks/_components/landingFonts";
import SubasCars from "@/src/blocks/subascars/desktop/SubasCars";

export const metadata = { title: "SubasCars · VMC Subastas" };

/** /blocks/subascars/embed — landing breve de SubasCars con la estructura de Vendo Mis Cosas 2. */
export default function SubasCarsEmbedPage(): JSX.Element {
  return <div className={LANDING_FONT_CLASS}><SubasCars /></div>;
}
