import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

const geoVoorZzpEnAdviesbureaus: DienstPagina = {
  slug: "geo-voor-zzp-en-adviesbureaus",
  metaTitel: "Als zzp'er of adviesbureau genoemd worden door AI · Foundable",
  description:
    "Een klant vraagt ChatGPT welk adviesbureau hem kan helpen. Foundable zorgt dat AI op jouw site leest wat je oplost en voor wie, ook als je met z'n drieën bent.",
  naam: "GEO voor zzp'ers en adviesbureaus",
  h1: "Als zzp'er of klein adviesbureau genoemd worden door AI",
  intro:
    "Een klant die advies zoekt, vraagt het ook aan ChatGPT. AI zoekt dan op internet en noemt een paar bureaus. Welke dat zijn, hangt vooral af van wat AI op hun sites leest. Foundable zorgt dat jouw site zegt welk probleem je oplost en voor wie. Een meting kost €295 en de audit €999.",
  content: (
    <>
      <H2>Een klant noemt zijn sector en zijn probleem</H2>
      <P>
        Een directeur van een woningcorporatie vraagt bijvoorbeeld welk bureau
        kan helpen met een nieuwe huurstrategie. Een zorginstelling zoekt
        iemand die een fusie begeleidt. Zo&rsquo;n vraag noemt een sector en
        een probleem. AI zoekt dan een pagina waar die twee samen staan. Zegt
        je site vooral dat je organisaties verder helpt, dan heeft AI dus
        weinig om je aan die vraag te koppelen.
      </P>

      <H2>Ook een bureau van drie mensen kan genoemd worden</H2>
      <P>
        Grote bureaus hebben meer pagina&rsquo;s en worden vaker genoemd op
        andere sites. Maar AI kiest per vraag. Een klein bureau dat &eacute;&eacute;n
        specialisme goed uitlegt, past soms beter bij die ene vraag dan een
        groot bureau dat alles doet. Hoe AI die keuze maakt, lees je in{" "}
        <A href="/kennis/hoe-kiest-chatgpt-bedrijven">Hoe kiest ChatGPT welke bedrijven het aanbeveelt?</A>
      </P>

      <H2>Je eigen naam en je bedrijfsnaam</H2>
      <P>
        Werk je onder een bedrijfsnaam, dan kent een klant soms alleen jouw
        naam. Of alleen die van je bedrijf. Staat nergens dat die twee bij
        elkaar horen, dan kan AI ze voor twee verschillende partijen houden.
        We zetten het daarom op je site in gewone tekst en in de code
        eronder.
      </P>

      <H2>Wat we voor zzp&rsquo;ers en kleine bureaus doen</H2>
      <UL>
        <LI>
          Per dienst een tekst die zegt welk probleem je oplost en voor welke
          klanten. We schrijven in jouw toon en jij keurt de teksten eerst
          goed.
        </LI>
        <LI>
          Code die AI vertelt wie je bent, wat je bureau doet en hoe je naam en
          je bedrijfsnaam bij elkaar horen (JSON-LD).
        </LI>
        <LI>Een FAQ met de vragen die je klanten stellen.</LI>
        <LI>
          Tips voor je LinkedIn en je profielen elders, zodat overal hetzelfde
          over je staat.
        </LI>
        <LI>Een meting vooraf en een nameting na 90 dagen.</LI>
      </UL>
      <P>
        Foundable is zelf ook een klein bureau. Quinten Orij doet het werk
        zelf. Op de pagina <A href="/cases">Cases</A> lees je hoe het ging bij
        een salestrainer en bij een maker van maatwerk bootzeilen.
      </P>
    </>
  ),
  faq: [
    {
      vraag: "Kan een klein adviesbureau genoemd worden door ChatGPT?",
      antwoord:
        "Ja, als AI op je site leest dat je de vraag van de klant beantwoordt. Een duidelijk specialisme helpt daarbij. Een plek in het antwoord kan niemand beloven, want AI stelt elk antwoord opnieuw samen.",
    },
    {
      vraag: "Moet ik naar buiten met mijn eigen naam of met mijn bedrijfsnaam?",
      antwoord:
        "Dat kies je zelf. Het gaat erom dat AI ziet dat ze bij elkaar horen. Daarom zetten we het op je site en in de code die AI leest.",
    },
    {
      vraag: "Wat kost dit voor een zzp'er of klein bureau?",
      antwoord:
        "De prijzen zijn voor iedereen gelijk. De meting kost €295 en de audit €999. De audit met inbouw kost €1.495 en de audit met nazorg €1.750. Alle prijzen zijn excl. btw.",
    },
  ],
};

export default geoVoorZzpEnAdviesbureaus;
