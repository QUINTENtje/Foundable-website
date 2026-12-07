import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

const geoVoorAdvocaten: DienstPagina = {
  slug: "geo-voor-advocaten",
  metaTitel: "GEO voor advocaten: genoemd worden door ChatGPT · Foundable",
  description:
    "Wie een advocaat zoekt, vraagt het ook aan ChatGPT, met een stad en een rechtsgebied erbij. Foundable zorgt dat AI op je site leest welke zaken je kantoor doet.",
  naam: "GEO voor advocaten",
  h1: "Als advocatenkantoor genoemd worden door ChatGPT",
  intro:
    "Iemand met een juridisch probleem vraagt ChatGPT welke advocaat hij kan bellen. Hij noemt er zijn stad en zijn probleem bij. AI noemt dan losse kantoren en leest daarvoor hun eigen site. Foundable zorgt dat jouw site zegt welke zaken je doet en waar. Een meting kost €295 en de audit €999.",
  content: (
    <>
      <H2>Met een stad erbij noemt AI losse kantoren</H2>
      <P>
        In onze scan van november stelden we ChatGPT, Claude en Gemini tien van
        zulke vragen. Bijvoorbeeld welke advocaat in Arnhem gespecialiseerd is
        in bouwrecht. In 29 van de 30 antwoorden noemden de modellen losse
        kantoren bij naam. In 22 van de 30 antwoorden stond de site van een
        kantoor zelf tussen de bronnen. De sites van de Orde van Advocaten
        kwamen ook vaak voorbij, met het register waarin advocaten hun
        rechtsgebieden opgeven.
      </P>

      <H2>De pagina per rechtsgebied telt</H2>
      <P>
        In de ChatGPT-app vroegen we welk kantoor in Groningen goed is in
        huurrecht. Het antwoord noemde vier kantoren. Bij drie haalde het de
        reden van hun pagina over huurrecht. Bij het vierde kwam de reden uit
        het profiel van een advocaat, met haar opleiding in huurrecht erbij.
      </P>
      <P>
        Een duidelijke pagina per rechtsgebied geeft AI dus iets om te noemen.
        Voor het profiel van elke advocaat geldt hetzelfde. Waarom AI zo kiest,
        lees je in{" "}
        <A href="/kennis/hoe-kiest-chatgpt-bedrijven">Hoe kiest ChatGPT welke bedrijven het aanbeveelt?</A>
      </P>

      <H2>Wat we voor advocatenkantoren doen</H2>
      <UL>
        <LI>
          Per rechtsgebied een tekst die zegt welke zaken je doet, voor wie en
          in welke regio. We schrijven in de woorden van je cli&euml;nten en in
          jouw toon. Jij keurt de teksten eerst goed.
        </LI>
        <LI>
          We kijken of de profielen van je advocaten zeggen wat AI zoekt, zoals
          het rechtsgebied, de opleidingen en het lidmaatschap van een
          specialistenvereniging.
        </LI>
        <LI>
          Code die AI vertelt wie je kantoor is, welke advocaten er werken en in
          welke rechtsgebieden (JSON-LD).
        </LI>
        <LI>Een FAQ met de vragen die cli&euml;nten stellen.</LI>
        <LI>
          Tips voor je vermelding in het register van de Orde en bij
          verenigingen van specialisten.
        </LI>
        <LI>Een meting vooraf en een nameting na 90 dagen.</LI>
      </UL>
      <P>
        Quinten Orij doet het werk zelf. Op de pagina <A href="/cases">Cases</A>{" "}
        lees je hoe het ging bij een bedrijf met veel vakjargon.
      </P>
    </>
  ),
  faq: [
    {
      vraag: "Wat is GEO voor advocaten?",
      antwoord:
        "GEO staat voor generative engine optimization. Voor een advocatenkantoor betekent het dat ChatGPT, Claude en Gemini begrijpen welke zaken je doet en waar. Dan kunnen ze je noemen als iemand een advocaat zoekt. Garanderen kan niemand, want AI stelt elk antwoord opnieuw samen.",
    },
    {
      vraag: "Werkt dit ook voor een klein kantoor?",
      antwoord:
        "Ja. In onze scan kwamen in 30 antwoorden meer dan honderd verschillende kantoren voor. Er is dus ruimte voor een klein kantoor met een duidelijk specialisme.",
    },
    {
      vraag: "Wat kost dit voor een advocatenkantoor?",
      antwoord:
        "De prijzen zijn voor iedereen gelijk. De meting kost €295 en de audit €999. De audit met inbouw kost €1.495 en de audit met nazorg €1.750. Alle prijzen zijn excl. btw.",
    },
  ],
};

export default geoVoorAdvocaten;
