import type { ReactNode } from "react";
import type { FaqItem } from "@/content/kennis/types";

/* Een dienstpagina beantwoordt één soort koopvraag ("welk GEO-bureau",
   "GEO-bureau Amsterdam", "vindbaar als spreker"). De woorden waarmee AI
   zoekt, staan in de titel, de kop en het adres van de pagina. */
export interface Prijskaart {
  naam: string;
  prijs: string;
  wat: string;
  href: string;
}

export interface DienstPagina {
  /** Adres zonder slash, bv. "geo-bureau". */
  slug: string;
  /** De <title>, met de zoekwoorden vooraan. */
  metaTitel: string;
  /** Meta description: wat de pagina beantwoordt, in één of twee zinnen. */
  description: string;
  /** Datum van de laatste inhoudelijke wijziging (bv. "2026-12-07"), voor de
      sitemap. Alleen bijwerken als de pagina zelf verandert. */
  bijgewerkt: string;
  /** Kruimelpad en naam in de structured data. */
  naam: string;
  h1: string;
  /** Openingsalinea: een direct, op zichzelf staand antwoord. */
  intro: string;
  content: ReactNode;
  faq: FaqItem[];
  /** Eigen prijskaarten in plaats van de vaste vier. Voor een pagina die
      niet alle producten aanbiedt, zoals die voor verhuurders. Zonder de
      meting erbij valt ook "Twijfel je? Begin met de meting" weg. */
  prijzen?: Prijskaart[];
  /** Knop onderaan. Standaard: de audit. */
  cta?: { label: string; href: string };
  /** true als de pagina zelf al zegt waar GEO voor staat. Dan laat de knop
      onderaan die uitleg weg. */
  geoUitgelegd?: boolean;
  /** Alleen bij een plaatspagina: de plaats voor areaServed. */
  plaats?: string;
}
