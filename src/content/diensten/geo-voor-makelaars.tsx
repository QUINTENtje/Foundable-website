import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

const geoVoorMakelaars: DienstPagina = {
  slug: "geo-voor-makelaars",
  metaTitel: "Als makelaar aanbevolen worden door ChatGPT · Foundable",
  description:
    "Kopers en verkopers vragen ChatGPT welke makelaar ze moeten nemen. AI kijkt naar je reviews en je site. Foundable zorgt dat je site zegt wat je doet en waar.",
  naam: "GEO voor makelaars",
  h1: "Als makelaar aanbevolen worden door ChatGPT",
  intro:
    "Wie een huis wil kopen of verkopen, vraagt ook ChatGPT welke makelaar goed is in zijn stad. AI noemt dan een paar kantoren en geeft er een reden bij. Vaak is dat een cijfer uit reviews of iets wat het kantoor op zijn site zegt. Foundable zorgt dat jouw site in gewone woorden zegt wat je doet en waar. Een meting kost €295 en de audit €999.",
  content: (
    <>
      <H2>Reviews en je eigen site</H2>
      <P>
        In onze scan van november stelden we ChatGPT, Claude en Gemini tien
        vragen van kopers en verkopers. In 25 van de 30 antwoorden noemden de
        modellen losse kantoren. Funda stond in 13 van de 30 antwoorden tussen
        de bronnen. Vaak gaven de modellen een cijfer uit reviews als reden,
        met het aantal beoordelingen erbij.
      </P>
      <P>
        In de ChatGPT-app vroegen we naar een makelaar in Haarlem om een huis
        te verkopen. Het antwoord noemde vijf kantoren. Bij elk kantoor stond
        het cijfer van Funda of Google, met het aantal beoordelingen.
      </P>

      <H2>Wat je anders doet, wil AI op je site lezen</H2>
      <P>
        Bij de vraag naar een makelaar met een vaste prijs in Eindhoven nam de
        app de tarieven over van de sites van de kantoren. Bij de vraag naar
        een makelaar voor expats linkte het antwoord naar de expatpagina&rsquo;s
        van kantoren. Werk je met een vaste prijs, help je vooral starters of
        ken je de nieuwbouw in je stad? Zet het dan op je site. Je cijfer laat
        zien dat klanten tevreden zijn. Je site vertelt waarvoor ze je kunnen
        bellen.
      </P>

      <H2>Wat we voor makelaars doen</H2>
      <UL>
        <LI>
          Teksten die in gewone woorden zeggen wat je doet, in welke plaatsen
          en wijken je werkt en waar je in gespecialiseerd bent. We schrijven
          in jouw toon en jij keurt de teksten eerst goed.
        </LI>
        <LI>Tips om je reviews ook op je eigen site te laten zien, met de bron erbij.</LI>
        <LI>
          Code die AI vertelt wie je kantoor is en waar je werkt (JSON-LD).
        </LI>
        <LI>Een FAQ met de vragen die kopers en verkopers stellen.</LI>
        <LI>Tips voor je profielen bij Funda en Google.</LI>
        <LI>Een meting vooraf en een nameting na 90 dagen.</LI>
      </UL>
      <P>
        Quinten Orij doet het werk zelf. Op de pagina <A href="/cases">Cases</A>{" "}
        lees je hoe het ging bij een verhuurder van vakantiewoningen aan de
        kust.
      </P>
    </>
  ),
  faq: [
    {
      vraag: "Hoe kiest ChatGPT een makelaar?",
      antwoord:
        "In onze scan keken de modellen vaak naar reviews bij Funda en Google. Ook wat het kantoor op zijn eigen site zegt, telde mee. Een garantie kan niemand geven, want AI stelt elk antwoord opnieuw samen.",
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
