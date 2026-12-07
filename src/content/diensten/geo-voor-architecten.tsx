import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

const geoVoorArchitecten: DienstPagina = {
  slug: "geo-voor-architecten",
  metaTitel: "Als architect genoemd worden door ChatGPT en AI · Foundable",
  description:
    "Particulieren vragen ChatGPT welke architect bij hun plan past. AI kiest bureaus om wat er op hun site staat. Foundable zet jouw specialiteit op je site.",
  naam: "GEO voor architecten",
  h1: "Als architect genoemd worden door ChatGPT",
  intro:
    "Wie wil verbouwen of bouwen, vraagt ook ChatGPT welke architect goed is in zijn plan. AI noemt dan losse bureaus en vertelt erbij waarom. Die reden haalt het vaak van de site van het bureau zelf. Foundable zorgt dat jouw site zegt waar je goed in bent en waar je werkt. Een meting kost €295 en de audit €999.",
  content: (
    <>
      <H2>De modellen noemen losse bureaus</H2>
      <P>
        In onze scan van november stelden we ChatGPT, Claude en Gemini tien
        vragen van particulieren. Bijvoorbeeld welk bureau in Utrecht duurzame
        woningen ontwerpt of wie een boerderij tot woning kan verbouwen. In 24
        van de 30 antwoorden noemden de modellen losse bureaus bij naam. Bij
        elke vraag met een plaats erin deden ze dat. Bij brede vragen zonder
        plaats verwezen ze soms naar het Architectenregister of de BNA.
      </P>

      <H2>De reden staat op de site van het bureau</H2>
      <P>
        In 21 van de 25 antwoorden met bronnen stond de site van een bureau
        zelf tussen de bronnen. Architectenweb en de BNA kwamen ook vaak
        voorbij. In de ChatGPT-app kregen we op drie van die vragen telkens
        vijf bureaus, met een kaartje en sterren erbij. Bij elk bureau noemde
        het antwoord een specialiteit, zoals duurzaam bouwen of moderne
        villa&rsquo;s. Vaak stond er een link bij naar de site van het bureau
        zelf.
      </P>
      <P>
        Projectfoto&rsquo;s laten zien wat je kunt, maar AI leest ze
        nauwelijks. Wat je ontwierp en voor wie moet er dus als tekst bij
        staan. Hoe AI een site leest, staat in{" "}
        <A href="/kennis/waarom-ai-je-website-niet-begrijpt">Waarom AI je website niet begrijpt</A>.
      </P>

      <H2>Wat we voor architecten doen</H2>
      <UL>
        <LI>
          Je specialiteit in gewone woorden op je site, met de plaatsen en de
          regio waar je werkt. We schrijven in jouw toon en jij keurt de
          teksten eerst goed.
        </LI>
        <LI>
          Tekst bij je projecten die vertelt wat de opdrachtgever wilde en wat
          je ontwierp. We beginnen bij de projecten die het best bij je
          specialiteit passen.
        </LI>
        <LI>
          Code die AI vertelt wie je bureau is, wat je ontwerpt en waar je
          werkt (JSON-LD).
        </LI>
        <LI>Een FAQ met de vragen die particulieren je stellen.</LI>
        <LI>Tips voor je profielen op Architectenweb en bij de BNA.</LI>
        <LI>Een meting vooraf en een nameting na 90 dagen.</LI>
      </UL>
      <P>
        Quinten Orij doet het werk zelf. Op de pagina <A href="/cases">Cases</A>{" "}
        lees je hoe het ging bij klanten in andere vakken.
      </P>
    </>
  ),
  faq: [
    {
      vraag: "Hoe word ik als architect genoemd door ChatGPT?",
      antwoord:
        "Zet op je site in gewone woorden waar je goed in bent en in welke regio je werkt. Zet ook tekst bij je projecten. AI leest die tekst en noemt de reden vaak in zijn antwoord. Beloven kan niemand iets, want AI stelt elk antwoord opnieuw samen.",
    },
    {
      vraag: "Telt mijn profiel op Architectenweb mee?",
      antwoord:
        "Ja. In onze scan stond Architectenweb in 9 van de 30 antwoorden tussen de bronnen. Je krijgt per profiel tips. De sites van de bureaus zelf stonden nog vaker tussen de bronnen. Je eigen site heb je zelf in de hand.",
    },
    {
      vraag: "Wat kost dit voor een architect?",
      antwoord:
        "De prijzen zijn voor iedereen gelijk. De meting kost €295 en de audit €999. De audit met inbouw kost €1.495 en de audit met nazorg €1.750. Alle prijzen zijn excl. btw.",
    },
  ],
};

export default geoVoorArchitecten;
