import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

const geoVoorAuteurs: DienstPagina = {
  slug: "geo-voor-auteurs",
  bijgewerkt: "2026-12-07",
  metaTitel: "Als auteur en expert genoemd worden door AI · Foundable",
  description:
    "Een klant die je boek nog niet kent, vraagt AI naar zijn probleem. Foundable schrijft je onderwerpen in zijn woorden voor je site, zodat AI je kan noemen.",
  naam: "GEO voor auteurs en experts",
  h1: "Als auteur en expert genoemd worden door AI",
  intro:
    "Heb je een boek geschreven? Een nieuwe klant kent dat boek vaak nog niet, dus hij vraagt ChatGPT naar zijn probleem. AI noemt dan vooral de experts van wie het een pagina over dat probleem vindt. Foundable schrijft die pagina voor je site. Een meting kost €295 en de audit €999.",
  content: (
    <>
      <H2>AI weet vaak al wie je bent</H2>
      <P>
        We legden ChatGPT, Claude en Gemini vragen voor over Nederlandse
        experts, onder wie ook auteurs. Als we iemand omschreven, bijvoorbeeld
        met zijn boek, wist AI in ruim 9 van de 10 antwoorden over wie het
        ging. Daarna vroegen we als klant welke expert we konden inhuren. Toen
        stond dezelfde expert maar in ongeveer een kwart van de antwoorden. Hoe
        dat komt, lees je in{" "}
        <A href="/kennis/waarom-ai-je-kent-maar-niet-aanraadt">Waarom AI je wel kent maar niet aanraadt</A>.
      </P>

      <H2>Je klant zoekt op zijn probleem</H2>
      <P>
        Wie je boek kent, vindt je meestal wel. Een klant die je nog niet
        kent, vraagt bijvoorbeeld welke expert een managementteam kan helpen
        met lastige gesprekken. AI zoekt dan een pagina over lastige
        gesprekken. Noemt je site dat onderwerp vooral met de titel van je
        boek, dan vindt AI daar dus weinig over.
      </P>
      <P>
        Je boek blijft wel je sterkste bewijs, want het laat zien dat je het
        vak kent. We zoeken uit welke vragen van klanten bij dat boek horen.
      </P>

      <H2>Wat we voor auteurs doen</H2>
      <UL>
        <LI>
          We halen de onderwerpen uit je boek en beschrijven ze in de woorden
          van je klant. Per onderwerp staat erbij voor wie het is en wat je
          ermee doet, zoals een lezing of een training. We schrijven in jouw
          toon en jij keurt de teksten eerst goed.
        </LI>
        <LI>
          Code die AI vertelt wie je bent (JSON-LD). Daarin zetten we ook welk
          boek je schreef, met de uitgever en het jaar.
        </LI>
        <LI>Een FAQ met de vragen die klanten over jouw onderwerp stellen.</LI>
        <LI>
          Tips voor de plekken buiten je site waar je boek staat, zoals je
          pagina bij je uitgever.
        </LI>
        <LI>Een meting vooraf en een nameting na 90 dagen.</LI>
      </UL>
      <P>
        <A href="/over">Quinten Orij</A> doet het werk zelf. Op de pagina{" "}
        <A href="/cases">Cases</A> lees je hoe het ging bij twee experts met
        een eigen boek.
      </P>
    </>
  ),
  faq: [
    {
      vraag: "Noemt ChatGPT mij vanzelf als ik een boek heb geschreven?",
      antwoord:
        "Dat gaat niet vanzelf. AI weet vaak wel wie je bent als iemand je boek omschrijft. Een klant die je nog niet kent, beschrijft zijn probleem. Het helpt als AI op je site leest dat jij dat probleem oplost. Ook een bekende auteur staat lang niet in elk antwoord, dus niemand kan je een garantie geven.",
    },
    {
      vraag: "Werkt dit ook als mijn boek al een paar jaar oud is?",
      antwoord:
        "Dat maakt niet uit. Het gaat om de onderwerpen uit je boek. Die schrijven we uit in de woorden die klanten nu gebruiken.",
    },
    {
      vraag: "Wat kost dit voor een auteur?",
      antwoord:
        "De prijzen zijn voor iedereen gelijk. De meting kost €295 en de audit €999. De audit met inbouw kost €1.495 en de audit met nazorg €1.750. Alle prijzen zijn excl. btw.",
    },
  ],
};

export default geoVoorAuteurs;
