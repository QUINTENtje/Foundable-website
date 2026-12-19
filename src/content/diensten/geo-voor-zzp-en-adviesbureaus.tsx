import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

const geoVoorZzpEnAdviesbureaus: DienstPagina = {
  slug: "geo-voor-zzp-en-adviesbureaus",
  bijgewerkt: "2026-12-07",
  metaTitel: "Als zzp’er of adviesbureau genoemd worden door AI · Foundable",
  description:
    "Een klant vraagt ChatGPT welk adviesbureau hem kan helpen. Foundable zorgt dat AI op jouw site kan lezen wat je oplost en voor wie, ook als je bureau klein is.",
  naam: "GEO voor zzp’ers en adviesbureaus",
  h1: "Als zzp’er of klein adviesbureau genoemd worden door AI",
  intro:
    "Vraagt een klant ChatGPT welk adviesbureau hem kan helpen, dan noemt AI een paar namen. Wat AI op de sites van die bureaus leest, telt daarbij mee. Foundable maakt teksten voor je site die zeggen welk probleem je oplost en voor wie. Een meting kost €295 en de audit €999.",
  content: (
    <>
      <H2>Een klant noemt zijn sector en zijn probleem</H2>
      <P>
        Een directeur van een woningcorporatie vraagt bijvoorbeeld welk bureau
        kan helpen met een nieuwe huurstrategie. Een zorginstelling zoekt
        iemand die een fusie begeleidt. Zo&rsquo;n vraag noemt een sector en
        een probleem. AI zoekt dan een pagina waar die twee samen staan. Zegt
        je site vooral dat je organisaties verder helpt, dan vindt AI die twee
        bij jou niet terug.
      </P>

      <H2>Ook een zzp&rsquo;er of een bureau van drie kan genoemd worden</H2>
      <P>
        Grote bureaus hebben meer pagina&rsquo;s en worden vaker genoemd op
        andere sites, maar AI kiest per vraag. Een klein bureau dat
        &eacute;&eacute;n specialisme goed uitlegt, past soms beter bij die
        ene vraag dan een groot bureau dat alles doet. Meer daarover staat
        in{" "}
        <A href="/kennis/hoe-kiest-chatgpt-bedrijven">Hoe kiest ChatGPT welke bedrijven het aanbeveelt?</A>
      </P>

      <H2>Je eigen naam en je bedrijfsnaam</H2>
      <P>
        Werk je onder een bedrijfsnaam, dan kent een klant soms alleen jouw
        naam of alleen die van je bedrijf. Staat op je site dat die twee bij
        elkaar horen, dan kan AI zien dat het in beide gevallen om jou gaat. Dat
        schrijven we voor je site uit, in gewone tekst en in de code eronder.
      </P>

      <H2>Wat we voor zzp&rsquo;ers en kleine bureaus doen</H2>
      <UL>
        <LI>
          Per dienst een tekst die zegt welk probleem je oplost en voor welke
          klanten. We schrijven in jouw toon en jij keurt de teksten eerst
          goed.
        </LI>
        <LI>
          Code die AI vertelt wie je bent (JSON-LD). Daarin staat ook dat je
          eigen naam en je bedrijfsnaam bij elkaar horen.
        </LI>
        <LI>
          Een FAQ met de vragen die opdrachtgevers stellen voor ze een bureau
          kiezen.
        </LI>
        <LI>
          Tips voor je LinkedIn en je profielen elders, zodat overal hetzelfde
          over je staat.
        </LI>
        <LI>Een meting vooraf en een nameting na 90 dagen.</LI>
      </UL>
      <P>
        Ook Foundable is een klein bureau, want{" "}
        <A href="/over">Quinten Orij</A> doet het werk zelf. Op de pagina{" "}
        <A href="/cases">Cases</A> lees je hoe het ging bij een salestrainer
        en bij een maker van maatwerk bootzeilen.
      </P>
    </>
  ),
  faq: [
    {
      vraag: "Kan een klein adviesbureau genoemd worden door ChatGPT?",
      antwoord:
        "Dat kan, als AI op je site leest dat je de vraag van de klant beantwoordt. Een duidelijk specialisme helpt daarbij. Bij dezelfde vraag wisselen de namen vaak. Een vaste plek in het antwoord bestaat dus niet.",
    },
    {
      vraag: "Kan ik beter mijn eigen naam gebruiken of mijn bedrijfsnaam?",
      antwoord:
        "Dat kies je zelf. Het gaat erom dat AI ziet dat ze bij elkaar horen. Dat leggen we vast in je teksten en in de code die AI leest.",
    },
    {
      vraag: "Wat kost dit voor een zzp’er of klein bureau?",
      antwoord:
        "De prijzen zijn voor iedereen gelijk. De meting kost €295 en de audit €999. De audit met inbouw kost €1.495 en de audit met nazorg €1.750. Alle prijzen zijn excl. btw.",
    },
  ],
};

export default geoVoorZzpEnAdviesbureaus;
