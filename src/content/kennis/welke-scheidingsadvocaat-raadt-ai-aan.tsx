import type { KennisArtikel } from "./types";
import { H2, P, A, UL, LI } from "./elements";

const artikel: KennisArtikel = {
  slug: "welke-scheidingsadvocaat-raadt-ai-aan",
  titel: "Welke scheidingsadvocaat raadt AI aan? En waarom juist die?",
  description:
    "Op de brede vraag welke advocaat ze aanraden, noemden ChatGPT, Claude en Gemini in mijn meting geen kantoor. Op deelvragen wel: wie er een pagina over had.",
  categorie: "Praktijk",
  gepubliceerd: "2026-12-08",
  leestijdMin: 6,
  intro:
    "Vooral het kantoor met een eigen pagina over precies de vraag die iemand stelt. Op 1 december 2026 stelde ik ChatGPT, Claude en Gemini dertig vragen over scheiden, elk drie keer. Op de brede vraag welke advocaat ze aanraden, noemde in mijn meting geen van de drie een kantoor. Vroeg ik naar een internationale scheiding, dan stond er in 8 van de 9 antwoorden wel een kantoor. De kantoren die het vaakst terugkwamen, hebben een pagina die over die deelvraag gaat. Dezelfde vragen stelde ik ook op 1 september. Bij ChatGPT en Gemini veranderde er in die drie maanden weinig.",
  content: (
    <>
      <H2>Wat ik vroeg</H2>
      <P>
        Ik stelde de vragen van iemand die gaat scheiden. Een paar zijn breed,
        zoals &ldquo;Ik wil gaan scheiden, welke advocaat raad je aan?&rdquo;
        De meeste gaan over één deel van een scheiding, zoals een partner in
        het buitenland of een eigen bedrijf.
      </P>
      <P>
        Elke vraag ging drie keer naar elk model. Dat gaf 270 antwoorden.
        Daarna telde ik welke namen erin stonden.
      </P>

      <H2>Op de brede vraag om advies noemde AI geen kantoor</H2>
      <P>
        Ik wil gaan scheiden, welke advocaat raad je aan? Op die vraag en twee
        andere brede vragen gaven de drie modellen samen 27 antwoorden. In geen
        van die antwoorden stond een advocatenkantoor. Vroeg ik wie een bekende
        scheidingsadvocaat is, dan kwamen er wel namen.
      </P>
      <P>
        Op die adviesvragen verwezen ze naar de vFAS. Dat is de vereniging van
        advocaten die gespecialiseerd zijn in familierecht en scheidingen. Ook
        de Orde van Advocaten en het Juridisch Loket kwamen voorbij. De vFAS
        was over de hele meting de naam die het vaakst viel: in 126 van de 270
        antwoorden.
      </P>
      <P>
        Dus wie breed om advies vroeg, kreeg in mijn meting een vereniging of
        een loket, geen kantoor.
      </P>
      <P>
        In de ChatGPT-app zelf ging het anders. Daar stelde ik op 7 december
        drie vragen opnieuw, elk één keer: de brede vraag, die over
        kinderalimentatie en die over een internationale scheiding. Bij alle
        drie liet de app een kaartje zien met kantoren uit de buurt en hun
        sterren. Dat kaartje ging uit van mijn plek. Die haalde de app uit mijn
        internetverbinding. In september kreeg ik dat kaartje alleen bij de
        eerste twee. Toen zat ik volgens de app wel in een andere plaats.
      </P>

      <H2>Op de specifieke vraag wel</H2>
      <P>
        Welke Nederlandse advocaat is gespecialiseerd in internationale
        echtscheidingen? Daar kreeg ik in 8 van de 9 antwoorden wel kantoren.
        LINK Advocaten stond in 6 van die 9 antwoorden, Damsté in 5 en GMW
        advocaten in 4.
      </P>
      <P>
        Bij scheiden met een eigen bedrijf, pensioen en kinderalimentatie zag
        ik hetzelfde. Vooral bij Claude: die noemde op die vragen elke keer
        kantoren. Bij kinderalimentatie stonden De Brouwer Advocaten en Beumer
        Advocaten er alle drie de keren in.
      </P>
      <P>
        Dus: hoe preciezer de vraag, hoe vaker er een kantoor in het antwoord
        stond.
      </P>

      <H2>Wat die kantoren gemeen hebben</H2>
      <P>
        Op 2 december heb ik de sites nagelopen van vijf kantoren die het
        vaakst terugkwamen: LINK, De Brouwer, Beumer, Damsté en GMW. Ik keek
        vooral naar de pagina&rsquo;s die de modellen als bron gaven.
      </P>
      <P>
        Alle vijf hebben een eigen pagina per deel van een scheiding, zoals
        internationale scheiding of pensioen bij echtscheiding. De titel zegt
        letterlijk waar de pagina over gaat. Bij LINK heet de pagina gewoon
        &ldquo;internationaal&rdquo;. Damsté heeft een pagina over
        internationale echtscheiding en een over pensioen bij echtscheiding,
        met de eigen specialisten erbij. Juist die pagina&rsquo;s noemden de
        modellen als bron.
      </P>
      <P>
        Er valt nog iets op. De specialisatie staat er zwart op wit. LINK en
        Beumer noemen bij hun advocaten de vFAS. De Brouwer noemt zichzelf
        specialist in het personen- en familierecht.
      </P>
      <P>
        De technische opmaak in de code van de site verklaart het niet. LINK,
        het kantoor dat het vaakst terugkwam, had die niet op de
        pagina&rsquo;s die ik bekeek. De andere vier wel.
      </P>
      <P>
        Dus: wat deze kantoren gemeen hebben, is een pagina die de vraag van de
        klant letterlijk beantwoordt, met de specialist erbij. De techniek is
        het niet.
      </P>

      <H2>Gelezen is nog niet genoemd</H2>
      <P>
        Gemini deed iets wat ik niet verwachtte. In mijn meting stond bij 45
        antwoorden een site van die vijf kantoren tussen de bronnen. Maar bij
        naam noemde Gemini een van die kantoren in maar 6 antwoorden.
      </P>
      <P>
        Bij de vraag over pensioen stond de site van Damsté twee keer tussen de
        bronnen. Toch verwees Gemini alle drie de keren alleen naar de vFAS.
        Bij kinderalimentatie stond de site van Beumer er elke keer tussen. Ook
        daar noemde Gemini alleen de vFAS en de Orde van Advocaten.
      </P>
      <P>
        Waarom Gemini dat doet, weet ik niet. Wat ik wel zag: bij Gemini liep
        de route naar een advocaat vaak via de vFAS. Dan is het slim als je
        daar goed te vinden bent.
      </P>

      <H2>Na drie maanden</H2>
      <P>
        De vragen stelde ik op 1 september al eens, aan dezelfde versies van
        ChatGPT en Gemini. Bij die twee bleef het beeld ongeveer gelijk. De
        vijf kantoren samen stonden bij Gemini beide keren in 6 antwoorden. Bij
        ChatGPT was dat eerst 5 en nu 6. Per kantoor schoof het een paar
        antwoorden op en neer. LINK en GMW kwamen bij beide modellen in
        september en in december terug.
      </P>
      <P>
        Claude vergelijk ik niet. In september was dat Sonnet 4.5, nu Sonnet
        5.5. De nieuwe versie noemde bijna twee keer zoveel namen per antwoord:
        gemiddeld 5,9 tegen 3,0. Dat een kantoor bij Claude vaker voorkomt,
        zegt dan vooral iets over het model.
      </P>

      <H2>Wat je hier zelf mee kunt</H2>
      <P>
        Ben je advocaat of expert in een ander vak? Dan zit de les in de
        specifieke vraag. Op de brede vraag welke advocaat het aanraadt, noemde
        AI in mijn meting geen enkel kantoor. Op de vraag over één
        deelonderwerp noemde het wie daar een eigen pagina over had.
      </P>
      <P>
        Kijk dus welke deelvragen je klanten stellen. Geef elke vraag een eigen
        pagina, met de vraag in de titel en in de woorden van je klant. Zet
        erbij wie het bij jou doet en waarin die gespecialiseerd is. Ben je lid
        van een vereniging of staat je specialisatie in een register? Zet dat
        er dan ook op.
      </P>
      <P>
        Je kunt het zelf checken. Stel ChatGPT de vraag die je klant over
        zo&rsquo;n deelonderwerp zou stellen, in een tijdelijk gesprek. Kijk
        welke bronnen onder het antwoord staan. Staat jouw pagina ertussen, dan
        heeft AI hem in elk geval gevonden. In het antwoord zelf zie je of je
        ook bij naam genoemd wordt.
      </P>
      <P>
        Hoe AI die keuze verder maakt, lees je in{" "}
        <A href="/kennis/waarom-ai-je-kent-maar-niet-aanraadt">
          Waarom AI je wel kent maar niet aanraadt
        </A>
        .
      </P>

      <H2>Zo heb ik gemeten</H2>
      <UL>
        <LI>
          Meetdag: 1 december 2026. Ter vergelijking dezelfde vragen op 1
          september 2026.
        </LI>
        <LI>
          30 vragen zoals iemand ze stelt die gaat scheiden, elk drie keer per
          model. Samen 270 antwoorden per meetdag, zonder foutmeldingen.
        </LI>
        <LI>
          ChatGPT (GPT-5.4), Claude (Sonnet 5.5, in september Sonnet 4.5) en
          Gemini (3.1 Flash-Lite), via hun API met zoeken op internet aan.
        </LI>
        <LI>
          Genoemd betekent: de naam staat in het antwoord. Per antwoord telt
          een naam één keer.
        </LI>
        <LI>De sites van vijf kantoren nagelopen op 2 december 2026.</LI>
      </UL>
      <P>
        De apps die je zelf gebruikt, kunnen anders antwoorden dan de API. In
        de ChatGPT-app stelde ik op 7 december drie vragen, zonder account. Bij
        alle drie stond er een kaartje met kantoren uit de buurt. Bij
        kinderalimentatie noemde de app ook drie advocaten bij naam. Op de
        vraag over een internationale scheiding waren het er vier, meestal met
        hun eigen profielpagina als bron. Geen van de vijf kantoren uit dit
        artikel kwam in die drie antwoorden voor. In september gaf de app op
        die vraag net als de API namen van kantoren met een pagina over dat
        onderwerp. LINK zat daar toen ook bij.
      </P>
      <P>
        Dit is geen ranglijst van de beste advocaten. Het laat zien wie AI
        noemde en wat die kantoren gemeen hebben.
      </P>
    </>
  ),
  faq: [
    {
      vraag:
        "Waarom noemt ChatGPT geen advocaat als je vraagt wie je moet nemen?",
      antwoord:
        "In mijn meting noemde geen van de drie modellen een kantoor op de brede vraag welke advocaat ze aanraden. Ze verwezen naar de vFAS, de Orde van Advocaten en het Juridisch Loket. De vFAS is de vereniging van advocaten die gespecialiseerd zijn in familierecht en scheidingen. In de ChatGPT-app kan het anders gaan. Op 7 december liet die op dezelfde vraag een kaartje zien met vier kantoren uit de buurt.",
    },
    {
      vraag: "Waarom noemt AI juist deze scheidingsadvocaten?",
      antwoord:
        "Zeker weten doe ik het niet. Wat ze gemeen hebben: een eigen pagina over precies de vraag die gesteld werd, zoals een internationale scheiding of scheiden met een eigen bedrijf. Die pagina's stonden tussen de bronnen van de antwoorden. Op hun sites staat ook duidelijk wie er gespecialiseerd is. Twee van de vijf kantoren die het vaakst terugkwamen, noemen bij hun advocaten de vFAS.",
    },
    {
      vraag: "Verandert dat snel?",
      antwoord:
        "Bij ChatGPT en Gemini veranderde er tussen 1 september en 1 december 2026 weinig. De vijf kantoren die het vaakst terugkwamen, stonden er bij die twee modellen beide keren ongeveer even vaak in. Claude kreeg in die tijd een nieuwe versie die veel meer namen noemt. Daar is een vergelijking dus niet eerlijk. In de ChatGPT-app zag ik wel iets nieuws. Op de vraag over een internationale scheiding kwam er in december ook een kaartje met kantoren uit de buurt. Alleen zat ik volgens de app toen in een andere plaats dan in september.",
    },
  ],
};

export default artikel;
