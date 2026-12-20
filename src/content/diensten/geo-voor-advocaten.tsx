import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

const geoVoorAdvocaten: DienstPagina = {
  slug: "geo-voor-advocaten",
  bijgewerkt: "2026-12-20",
  geoUitgelegd: true,
  metaTitel: "GEO voor advocaten: genoemd worden door ChatGPT · Foundable",
  description:
    "Wie een advocaat zoekt, vraagt het ook aan ChatGPT, met een stad en een rechtsgebied erbij. Foundable zorgt dat AI op je site kan lezen welke zaken je doet.",
  naam: "GEO voor advocaten",
  h1: "Als advocatenkantoor genoemd worden door ChatGPT",
  intro:
    "Iemand met een juridisch probleem vraagt ChatGPT welke advocaat hij kan bellen. Hij zet er zijn stad bij. AI geeft dan namen van kantoren en leest daarvoor ook hun eigen site. Foundable zet voor je site per rechtsgebied op een rij welke zaken je doet en waar. Een meting kost €295 en de audit €999.",
  content: (
    <>
      <H2>Met een stad erbij noemt AI kantoren bij naam</H2>
      <P>
        Welke advocaat in Arnhem is gespecialiseerd in bouwrecht? Dat was een
        van de tien vragen die ChatGPT, Claude en Gemini kregen in onze scan
        van november. In 29 van de 30 antwoorden stonden kantoren bij naam.
        In 22 antwoorden zat de site van een kantoor zelf tussen de bronnen en
        in 13 de sites van de Orde van Advocaten. Daar staat het register
        waarin advocaten hun rechtsgebieden opgeven.
      </P>

      <H2>De pagina per rechtsgebied telt</H2>
      <P>
        Begin december vroegen we in de app van ChatGPT welk kantoor in
        Groningen goed is in huurrecht. ChatGPT gaf vier kantoren. Bij drie
        haalde het de reden van hun eigen pagina over huurrecht. Bij het
        kantoor dat bovenaan stond, kwam de reden uit het profiel van een
        advocaat, met haar opleiding in huurrecht erbij.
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
          Per rechtsgebied een tekst die zegt welke zaken je doet en voor wie.
          Ook de regio waar je werkt staat erin. We schrijven in de woorden van
          je cli&euml;nten en in jouw toon. Jij keurt de teksten eerst goed.
        </LI>
        <LI>
          We kijken of de profielen van je advocaten zeggen wat AI zoekt, zoals
          het rechtsgebied en de opleidingen. Ook het lidmaatschap van een
          specialistenvereniging telt mee.
        </LI>
        <LI>
          Code die AI vertelt wie je bent (JSON-LD). Daarin staan ook je
          advocaten en hun rechtsgebieden.
        </LI>
        <LI>Een FAQ met de vragen die cli&euml;nten stellen.</LI>
        <LI>
          Tips voor je vermelding in het register van de Orde en bij je
          specialistenvereniging.
        </LI>
        <LI>Een meting vooraf en een nameting na 90 dagen.</LI>
      </UL>
      <P>
        <A href="/over">Quinten Orij</A> doet het werk zelf. Op de pagina{" "}
        <A href="/cases">Cases</A> lees je hoe het ging bij een bedrijf met
        veel vakjargon, net als in de advocatuur.
      </P>
    </>
  ),
  faq: [
    {
      vraag: "Wat is GEO voor advocaten?",
      antwoord:
        "GEO staat voor generative engine optimization. Voor een advocatenkantoor betekent het dat ChatGPT, Claude en Gemini begrijpen welke zaken je doet en waar. Dan kunnen ze je noemen als iemand een advocaat zoekt. AI weegt ook andere bronnen mee, zoals het register van de Orde. Daarom kan niemand beloven dat jouw kantoor erbij staat.",
    },
    {
      vraag: "Werkt dit ook voor een klein kantoor?",
      antwoord:
        "Dat kan. In onze scan van november noemden de modellen in 30 antwoorden ongeveer honderd verschillende kantoren. Het waren dus niet steeds dezelfde namen. Ook een klein kantoor met een duidelijk specialisme kan ertussen staan.",
    },
    {
      vraag: "Wat kost dit voor een advocatenkantoor?",
      antwoord:
        "De prijzen zijn voor iedereen gelijk. De meting kost €295 en de audit €999. De audit met inbouw kost €1.495 en de audit met nazorg €1.750. Alle prijzen zijn excl. btw.",
    },
  ],
};

export default geoVoorAdvocaten;
