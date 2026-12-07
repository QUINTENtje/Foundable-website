import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

const geoVoorArchitecten: DienstPagina = {
  slug: "geo-voor-architecten",
  bijgewerkt: "2026-12-07",
  metaTitel: "GEO voor architecten: genoemd worden door ChatGPT · Foundable",
  description:
    "Particulieren vragen ChatGPT welke architect bij hun plan past. AI leest daarvoor ook sites van bureaus. Foundable zorgt dat je site je specialiteit noemt.",
  naam: "GEO voor architecten",
  h1: "Als architect genoemd worden door ChatGPT",
  intro:
    "Een stel dat een oude boerderij wil verbouwen, vraagt ChatGPT welke architect daar goed in is. AI noemt dan een paar bureaus bij naam en vertelt erbij waarom. Die reden haalt AI vaak van de site van het bureau. Foundable beschrijft voor je site wat je specialiteit is en in welke regio je werkt. Een meting kost €295 en de audit €999.",
  content: (
    <>
      <H2>Tien vragen van particulieren</H2>
      <P>
        Voor onze scan van november schreven we tien vragen zoals een
        particulier ze stelt. Een van die vragen was welk bureau in Utrecht
        duurzame woningen ontwerpt. ChatGPT, Claude en Gemini noemden in 24
        van de 30 antwoorden bureaus bij naam. Bij elke vraag met een plaats
        erin deden ze dat. Bij brede vragen zonder plaats verwezen ze soms
        naar het Architectenregister of de BNA.
      </P>

      <H2>AI leest vooral de sites van de bureaus</H2>
      <P>
        In onze scan van november hadden 25 van de 30 antwoorden bronnen. In
        21 daarvan stond de site van een bureau zelf ertussen. Architectenweb
        en de BNA kwamen ook voor, maar minder vaak.
      </P>
      <P>
        In december stelden we drie van die vragen opnieuw, nu in de app van
        ChatGPT. We kregen telkens vijf bureaus, met een kaartje en sterren
        erbij. Bij elk bureau stond een specialiteit, zoals duurzaam bouwen of
        moderne villa&rsquo;s. Bij twee of drie bureaus per antwoord stond een
        link naar hun site of een project.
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
          Een tekst voor je site die je specialiteit noemt, met de plaatsen en
          de regio waar je werkt. We schrijven in jouw toon en jij keurt de
          teksten eerst goed.
        </LI>
        <LI>
          Tekst bij je projecten die vertelt wat de opdrachtgever wilde en wat
          je ontwierp. We beginnen bij de projecten die het best bij je
          specialiteit passen.
        </LI>
        <LI>Code die AI vertelt wie je bent en wat je ontwerpt (JSON-LD).</LI>
        <LI>Een FAQ met de vragen die particulieren je stellen.</LI>
        <LI>Tips voor je profielen op Architectenweb en bij de BNA.</LI>
        <LI>Een meting vooraf en een nameting na 90 dagen.</LI>
      </UL>
      <P>
        <A href="/over">Quinten Orij</A> doet het werk zelf. Op de pagina{" "}
        <A href="/cases">Cases</A> lees je hoe het ging bij klanten in andere
        vakken.
      </P>
    </>
  ),
  faq: [
    {
      vraag: "Hoe word ik als architect genoemd door ChatGPT?",
      antwoord:
        "Zet op je site waar je goed in bent en in welke regio je werkt. Schrijf ook bij je projecten wat de opdrachtgever wilde. AI leest die tekst en haalt er vaak de reden uit om een bureau te noemen. Elk model kiest anders, dus niemand weet vooraf welke bureaus erin staan.",
    },
    {
      vraag: "Telt mijn profiel op Architectenweb mee?",
      antwoord:
        "Ja. In onze scan van november stond Architectenweb in 9 van de 30 antwoorden tussen de bronnen. De sites van de bureaus kwamen nog vaker voor. Je hebt je eigen site zelf in de hand, dus daar beginnen we. Voor je profiel op Architectenweb krijg je tips.",
    },
    {
      vraag: "Wat kost dit voor een architect?",
      antwoord:
        "De prijzen zijn voor iedereen gelijk. De meting kost €295 en de audit €999. De audit met inbouw kost €1.495 en de audit met nazorg €1.750. Alle prijzen zijn excl. btw.",
    },
  ],
};

export default geoVoorArchitecten;
