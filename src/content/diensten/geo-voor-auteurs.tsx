import type { DienstPagina } from "./types";
import { H2, P, UL, LI, A } from "@/content/kennis/elements";

const geoVoorAuteurs: DienstPagina = {
  slug: "geo-voor-auteurs",
  metaTitel: "Als auteur door AI genoemd worden als expert · Foundable",
  description:
    "Een klant vraagt AI naar zijn probleem. De titel van je boek kent hij nog niet. Foundable zet je onderwerpen in zijn woorden op je site, zodat AI je kan noemen.",
  naam: "GEO voor auteurs en experts",
  h1: "Als auteur door AI genoemd worden als expert",
  intro:
    "Een klant die een expert zoekt, vraagt het ook aan ChatGPT. Hij beschrijft dan zijn probleem, want de titel van je boek kent hij nog niet. AI noemt vooral de experts van wie het een pagina over dat probleem vindt. Foundable zorgt dat die pagina op jouw site staat. Een meting kost €295 en de audit €999.",
  content: (
    <>
      <H2>AI weet vaak al wie je bent</H2>
      <P>
        We vroegen ChatGPT, Claude en Gemini naar 81 Nederlandse experts, onder
        wie ook auteurs. Omschreven we iemand, bijvoorbeeld met het boek dat
        hij schreef, dan wist AI in ruim 9 van de 10 antwoorden wie we
        bedoelden. Vroegen we als klant wie we moesten inhuren, dan noemde AI
        diezelfde expert in ongeveer een kwart van de antwoorden. Meer over dit
        onderzoek staat in{" "}
        <A href="/kennis/waarom-ai-je-kent-maar-niet-aanraadt">Waarom AI je wel kent maar niet aanraadt</A>.
      </P>

      <H2>Je klant zoekt op zijn probleem</H2>
      <P>
        Wie je boek kent, vindt je meestal wel. Een klant die je nog niet
        kent, vraagt bijvoorbeeld welke expert een managementteam kan helpen
        met lastige gesprekken. AI zoekt dan naar een pagina over lastige
        gesprekken. Staat je onderwerp vooral als boektitel op je site, dan
        heeft AI dus weinig om je aan die vraag te koppelen.
      </P>
      <P>
        Je boek blijft wel je sterkste bewijs. Het laat zien dat je het vak
        kent. We maken op je site zichtbaar welke vragen van klanten bij dat
        boek horen.
      </P>

      <H2>Wat we voor auteurs doen</H2>
      <UL>
        <LI>
          We halen de onderwerpen uit je boek en zetten ze op je site in de
          woorden van je klant. Per onderwerp staat erbij voor wie het is en wat
          je ermee doet, zoals een lezing, een training of advies. We schrijven
          in jouw toon en jij keurt de teksten eerst goed.
        </LI>
        <LI>
          Code die AI vertelt wie je bent en dat jij de auteur bent van je boek,
          met de uitgever en het jaar (JSON-LD).
        </LI>
        <LI>Een FAQ met de vragen die klanten over jouw onderwerp stellen.</LI>
        <LI>
          We kijken wat er beter kan aan je profielen buiten je site, zoals je
          pagina bij je uitgever.
        </LI>
        <LI>Een meting vooraf en een nameting na 90 dagen.</LI>
      </UL>
      <P>
        Quinten Orij doet het werk zelf. Op de pagina <A href="/cases">Cases</A>{" "}
        lees je hoe het ging bij twee experts met een eigen boek.
      </P>
    </>
  ),
  faq: [
    {
      vraag: "Noemt ChatGPT mij vanzelf als ik een boek heb geschreven?",
      antwoord:
        "Dat gaat niet vanzelf. AI weet vaak wel wie je bent als iemand je boek omschrijft. Een klant beschrijft alleen zijn probleem. Dan moet AI op je site lezen dat jij dat probleem oplost. Beloven kan niemand iets, want AI stelt elk antwoord opnieuw samen.",
    },
    {
      vraag: "Werkt dit ook als mijn boek al een paar jaar oud is?",
      antwoord:
        "Ja. Het gaat om de onderwerpen uit je boek. Die zetten we op je site in de woorden die klanten nu gebruiken.",
    },
    {
      vraag: "Wat kost dit voor een auteur?",
      antwoord:
        "De prijzen zijn voor iedereen gelijk. De meting kost €295 en de audit €999. De audit met inbouw kost €1.495 en de audit met nazorg €1.750. Alle prijzen zijn excl. btw.",
    },
  ],
};

export default geoVoorAuteurs;
