import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

/* Pagina voor verhuurders van vakantiehuizen. Hier verkopen we begrijpen:
   klopt wat AI over je huis vertelt? Daarom staan de meting van €295 en de
   nazorg niet in het prijsblok. De knop gaat naar de audit met inbouw. Het
   voorbeeld is verzonnen: geen echte huizen, gidsen of bedragen. Niets
   ervan komt van klanten. */
const vakantieverhuur: DienstPagina = {
  slug: "vakantieverhuur",
  bijgewerkt: "2026-12-18",
  metaTitel: "ChatGPT over je vakantiehuis: klopt het? · Foundable",
  description:
    "Foundable zoekt uit wat ChatGPT, Claude en Gemini over je vakantiehuis vertellen en zet de feiten zo op je site dat AI ze goed kan lezen.",
  naam: "Audit voor vakantiehuizen",
  h1: "Klopt wat ChatGPT over je vakantiehuis vertelt?",
  intro:
    "Volgens de ANWB gebruiken steeds meer Nederlanders AI bij het plannen van hun vakantie. Foundable zoekt uit wat ChatGPT, Claude en Gemini dan over je huis vertellen en zet de feiten zo op je site dat AI ze goed kan lezen. De audit kost €1.495 met inbouw en €999 zonder inbouw, excl. btw.",
  content: (
    <>
      <H2>Waar haalt ChatGPT zijn antwoord vandaan?</H2>
      <P>
        ChatGPT, Claude en Gemini lezen je eigen site. Ze lezen ook gidsen en
        platforms als Booking en Airbnb. Op al die plekken staat niet altijd
        hetzelfde.
      </P>
      <P>
        Stel: op je site staat dat een week in je huis vanaf €1.600 kost. Een
        gast vraagt ChatGPT wat een week bij jou kost. Hij krijgt te horen
        &ldquo;vanaf ongeveer €825 per week&rdquo;, met de naam van een gids
        erbij. Misschien schrikt hij straks van je echte prijs. Jij merkt er
        niks van, want die vraag stelde hij niet aan jou.
      </P>
      <P>
        Staat je prijs alleen in je boekingsmodule of op een plaatje, dan kan
        ChatGPT hem vaak niet lezen. Hij noemt dan het bedrag van een gids of
        zegt dat hij je prijs niet kan vinden. Zegt je site op twee plekken
        iets anders over de hond, dan kan ChatGPT gaan twijfelen.
      </P>

      <H2>Wat zit er in de audit?</H2>
      <UL>
        <LI>
          Wat ChatGPT, Claude en Gemini nu over je huis vertellen. Bij elke
          fout zoeken we uit waar hij vandaan komt.
        </LI>
        <LI>
          Een feitenblad met alles wat een gast wil weten, van de prijs tot de
          hond. Jij keurt het goed.
        </LI>
        <LI>
          Nieuwe teksten en veelgestelde vragen voor je site. Zo staat elk feit
          overal op je site hetzelfde.
        </LI>
        <LI>
          Code met dezelfde feiten als op je pagina&rsquo;s, in een vorm die AI
          en Google goed kunnen lezen. Wat AI daarin leest, zien je gasten ook
          gewoon op je site.
        </LI>
        <LI>Per gids en platform wat er nu staat en wat het moet worden.</LI>
        <LI>Alles in elke taal van je site.</LI>
      </UL>

      <H2>Hoe meten we wat klopt?</H2>
      <P>
        Onze meting &ldquo;Begrijpt AI je?&rdquo; telt hoeveel antwoorden over
        je huis kloppen. We stellen ChatGPT, Claude en Gemini ongeveer tien
        vragen met de naam van je huis, in de talen van je site. Bijvoorbeeld:
      </P>
      <UL>
        <LI>Wat kost een week en wat zit er bij de prijs?</LI>
        <LI>Voor hoeveel personen is het huis?</LI>
        <LI>Mag de hond mee?</LI>
        <LI>Hoe ver is het naar het strand of het bos?</LI>
      </UL>
      <P>
        Elk model krijgt elke vraag drie keer. Samen zijn dat ongeveer 90
        antwoorden, ook als je site meer talen heeft. Elk antwoord leggen we
        naast het feitenblad dat jij goedkeurt. De eerste keer meten we
        vooraf, in de audit. Staat alles 90 dagen op je site, dan stellen we
        dezelfde vragen opnieuw. Beide metingen zitten in de prijs, met en
        zonder inbouw.
      </P>
      <P>
        Wat er bij de tweede meting uitkomt, hebben we niet in de hand. AI
        leest soms nog weken een oude kopie van je site en een gids past niet
        altijd iets aan.
      </P>

      <H2>Met of zonder inbouw?</H2>
      <P>
        Met inbouw (€1.495 excl. btw) zetten wij alles op je site zodra jij de
        teksten hebt goedgekeurd. Daarna lopen we elke pagina na en vragen we
        de gidsen om een correctie, met jou in de cc. Je advertenties op
        Booking en Airbnb pas je zelf aan, met onze tekst.
      </P>
      <P>
        Voor de inbouw nodig je ons uit als medewerker in je website. Dit kan
        bij sites in een gangbaar systeem zoals WordPress, Wix of Squarespace.
        Draait je site op iets anders, dan kijken we samen wat handig is.
      </P>
      <P>
        Zonder inbouw (€999 excl. btw) krijg je alles klaar om zelf te
        plaatsen of te laten plaatsen.
      </P>
      <P>
        Je betaalt één prijs per site, ook als er meer huizen op staan of je
        site meer talen heeft.
      </P>

      <H2>Wie doet het werk?</H2>
      <P>
        <A href="/over">Quinten Orij</A> doet het werk zelf. Op de pagina{" "}
        <A href="/cases#ory-aan-zee">Cases</A> lees je wat hij deed voor een
        verhuurder van vakantiewoningen aan de kust.
      </P>
    </>
  ),
  prijzen: [
    {
      naam: "De audit met inbouw",
      prijs: "€1.495",
      wat: "Wij zetten alles op je site en vragen de gidsen om een correctie",
      href: "/start?keuze=inbouw",
    },
    {
      naam: "De audit",
      prijs: "€999",
      wat: "Alles klaar om zelf te plaatsen of te laten plaatsen",
      href: "/start",
    },
  ],
  faq: [
    {
      vraag: "Ik sta al op Booking en Airbnb. Is dat niet genoeg?",
      antwoord:
        "Booking en Airbnb regelen je advertentie op hun eigen site. Vraagt een gast ChatGPT naar je huis, dan haalt ChatGPT zijn antwoord ook van je eigen site en van gidsen. In de audit lopen we al die plekken na. Voor je advertenties krijg je van ons de tekst, zodat ze hetzelfde zeggen als je site.",
    },
    {
      vraag: "Mijn prijs staat al op mijn site. Waarom noemt ChatGPT dan een ander bedrag?",
      antwoord:
        "ChatGPT leest ook gidsen en kiest zelf welk bedrag hij noemt. Dat doet hij soms ook als je prijs gewoon op je site staat. In de audit zoeken we daarom ook uit welke gidsen een ander bedrag noemen. Staat je prijs nu alleen in je boekingsmodule, dan komt er een vanafprijs in gewone tekst bij.",
    },
    {
      vraag: "Kan ik de gids niet zelf vragen om het aan te passen?",
      antwoord:
        "Dat kan zeker. Vaak noemen meer gidsen een prijs, dus in de audit zoeken we ze allemaal op. Ook je eigen site moet je prijs zo noemen dat AI hem goed kan lezen. Met inbouw vragen wij de gidsen om een correctie.",
    },
    {
      vraag: "Wat kost het?",
      antwoord:
        "De audit met inbouw kost €1.495 excl. btw. Dan zetten wij alles op je site. Plaats je het liever zelf of laat je het plaatsen, dan is het €999 excl. btw. Je betaalt één prijs per site, ook als er meer huizen op staan of je site meer talen heeft.",
    },
    {
      vraag: "Beloven jullie meer boekingen?",
      antwoord:
        "Nee, dat kan niemand beloven. We beloven ons werk: met inbouw staat elk feit goed op je site, zonder inbouw krijg je alles klaar om te plaatsen. Voor elke gids en elk platform krijg je wat er moet veranderen.",
    },
  ],
  cta: { label: "Start je audit met inbouw", href: "/start?keuze=inbouw" },
};

export default vakantieverhuur;
