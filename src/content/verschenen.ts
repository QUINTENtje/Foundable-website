/* Gastartikelen van Quinten in andere bladen, voor "Verschenen in" op /over.
   Nieuw stuk? Zet het bovenaan. Alleen een samenvatting in eigen woorden en een
   link, nooit de hele tekst: die staat bij het blad.
   De regel in de hero van de homepage noemt de bladen los, pas die dan ook aan. */
export interface Verschenen {
  titel: string;
  /* Blad en datum, zoals het onder de titel staat. */
  waar: string;
  samenvatting: string;
  link: { tekst: string; url: string };
}

export const verschenen: Verschenen[] = [
  {
    titel: "Wie via AI een zzp’er zoekt, vindt vooral bureaus en platforms",
    waar: "ZiPconomy, 16 december 2026",
    samenvatting:
      "Ik stelde ChatGPT, Claude en Gemini zes vragen die een opdrachtgever ook zou stellen. In 5 van de 54 antwoorden noemde AI een zzp’er bij naam.",
    link: {
      tekst: "Lees het op ZiPconomy",
      url: "https://www.zipconomy.nl/2026/12/wie-via-ai-een-zzper-zoekt-krijgt-vooral-bureaus-en-platforms/",
    },
  },
  {
    titel: "In 2027 maakt AI de eerste shortlist",
    waar: "Meeting Magazine, nummer 6 van 2026, in ‘Wat brengt 2027?’",
    samenvatting:
      "Hoe vind je straks een spreker of een locatie voor je event? Ik vroeg het aan ChatGPT, Claude en Gemini en keek welke bronnen ze gebruikten.",
    link: {
      tekst: "Lees het bij Meeting Magazine",
      url: "https://www.meetingmagazine.nl/magazine/artikel/2083/53054/wat-brengt-2027",
    },
  },
];
