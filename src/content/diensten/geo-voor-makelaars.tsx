import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

const geoVoorMakelaars: DienstPagina = {
  slug: "geo-voor-makelaars",
  bijgewerkt: "2026-12-07",
  metaTitel: "GEO voor makelaars: aanbevolen worden door ChatGPT · Foundable",
  description:
    "Kopers en verkopers vragen ChatGPT welke makelaar goed is. AI kijkt naar je reviews en naar je site. Foundable schrijft voor je site wat je doet en waar.",
  naam: "GEO voor makelaars",
  h1: "Als makelaar aanbevolen worden door ChatGPT",
  intro:
    "Welke makelaar is goed in jouw stad? Vraag het ChatGPT en je krijgt een paar kantoren, vaak met reviews als reden. AI kan ook overnemen wat een kantoor op zijn eigen site zegt, zoals een vaste prijs. Foundable zoekt uit wat jij anders doet en schrijft dat op voor je site. Een meting kost €295 en de audit €999.",
  content: (
    <>
      <H2>Reviews en je eigen site</H2>
      <P>
        In onze scan van november deden we alsof we een huis wilden kopen of
        verkopen. We stelden ChatGPT, Claude en Gemini tien vragen en kregen in
        25 van de 30 antwoorden namen van kantoren. Als reden noemden de
        modellen vaak reviews, meestal met een cijfer en het aantal erbij. Bij
        26 antwoorden stonden bronnen. In 18 daarvan zat de site van een
        kantoor zelf ertussen en in 13 Funda.
      </P>
      <P>
        Ook in de app van ChatGPT vroegen we naar een makelaar in Haarlem om
        een huis te verkopen. We kregen vijf kantoren, elk met een cijfer van
        Funda of Google.
      </P>

      <H2>Wat AI van je eigen site overneemt</H2>
      <P>
        Bij de vraag naar een makelaar met een vaste prijs in Eindhoven nam de
        app de tarieven over van de sites van de kantoren. Ging de vraag over
        expats, dan linkte het antwoord naar de expatpagina&rsquo;s van
        kantoren. Werk je met een vaste prijs of help je vooral starters? Zet
        het dan op je site. Je cijfer laat zien dat klanten tevreden zijn, maar
        op je site leest AI waarvoor ze je kunnen bellen. Hoe AI dat afweegt,
        lees je in{" "}
        <A href="/kennis/hoe-kiest-chatgpt-bedrijven">Hoe kiest ChatGPT welke bedrijven het aanbeveelt?</A>
      </P>

      <H2>Wat we voor makelaars doen</H2>
      <UL>
        <LI>
          Teksten die zeggen waar je in gespecialiseerd bent en in welke
          plaatsen en wijken je werkt. We schrijven in jouw toon en jij keurt
          de teksten eerst goed.
        </LI>
        <LI>Tips om je reviews ook op je eigen site te laten zien, met de bron erbij.</LI>
        <LI>
          Code die AI vertelt wie je bent en in welke plaatsen je werkt
          (JSON-LD).
        </LI>
        <LI>Een FAQ met de vragen die kopers en verkopers stellen.</LI>
        <LI>Tips voor je profielen bij Funda en Google.</LI>
        <LI>Een meting vooraf en een nameting na 90 dagen.</LI>
      </UL>
      <P>
        <A href="/over">Quinten Orij</A> doet het werk zelf. Op de pagina{" "}
        <A href="/cases">Cases</A> lees je hoe het ging bij een verhuurder van
        vakantiewoningen aan de kust.
      </P>
    </>
  ),
  faq: [
    {
      vraag: "Hoe kiest ChatGPT een makelaar?",
      antwoord:
        "In onze scan van november gaven de modellen vaak reviews als reden, vooral die op Funda. Ook wat het kantoor op zijn eigen site zegt, telde mee. Het rijtje verschilt per vraag en kan de volgende keer anders zijn.",
    },
    {
      vraag: "Heb ik meer reviews nodig?",
      antwoord:
        "Reviews tellen mee, want AI noemt ze vaak als reden. Met alleen een goed cijfer weet AI nog niet bij welke vraag het je moet noemen. Daarvoor leest het je site.",
    },
    {
      vraag: "Wat kost dit voor een makelaar?",
      antwoord:
        "De prijzen zijn voor iedereen gelijk. De meting kost €295 en de audit €999. De audit met inbouw kost €1.495 en de audit met nazorg €1.750. Alle prijzen zijn excl. btw.",
    },
  ],
};

export default geoVoorMakelaars;
