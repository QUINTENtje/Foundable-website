interface JsonLdProps {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

// Sitewide entiteits-graaf: gedeeld op elke pagina via de root layout.
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.foundable.nl/#website",
      url: "https://www.foundable.nl",
      name: "Foundable",
      alternateName: "Foundable.nl",
      inLanguage: "nl-NL",
      publisher: { "@id": "https://www.foundable.nl/#organization" },
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.foundable.nl/#organization",
      name: "Foundable",
      alternateName: "Foundable.nl",
      url: "https://www.foundable.nl",
      sameAs: [
        "https://www.linkedin.com/company/foundable-nl",
        "https://www.google.com/maps?cid=7591528248257612358",
        "https://www.sortlist.nl/agency/foundable",
        "https://clutch.co/profile/foundable",
        "https://www.designrush.com/agency/profile/foundable",
        "https://feedbax.ai/profile/foundable",
      ],
      identifier: {
        "@type": "PropertyValue",
        propertyID: "KvK",
        value: "96898267",
      },
      logo: "https://www.foundable.nl/logo.png",
      image: "https://www.foundable.nl/quinten.jpg",
      email: "quinten@foundable.nl",
      telephone: "+31 6 38389591",
      priceRange: "€295–€1.750 excl. BTW",
      areaServed: { "@type": "Country", name: "Nederland" },
      foundingLocation: "Amsterdam, Nederland",
      founder: { "@id": "https://www.foundable.nl/#quinten-orij" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Andreasplein 84",
        postalCode: "1058 GD",
        addressLocality: "Amsterdam",
        addressCountry: "NL",
      },
      description:
        "Foundable is een GEO-bureau (Generative Engine Optimization) in Amsterdam. Foundable helpt gevestigde experts en gespecialiseerde dienstverleners om zichtbaar en accuraat weergegeven te worden in AI-zoekmachines zoals ChatGPT, Perplexity, Claude en Google AI, via een complete GEO-audit.",
      knowsAbout: [
        "GEO",
        "Generative Engine Optimization",
        "AI-zichtbaarheid",
        "structured data",
        "JSON-LD",
        "ChatGPT-zichtbaarheid",
      ],
      makesOffer: [
        {
          "@type": "Offer",
          name: "De meting",
          description:
            "Eenmalige AI-zichtbaarheidsmeting over 225 echte antwoorden: hoe vaak AI je noemt, wat AI over je vertelt en de top 10 namen die AI in jouw vak noemt. Foundable maakt de vragen voor het vak: twintig die klanten zouden stellen, plus vijf over het bedrijf zelf. Gemeten op ChatGPT, Claude en Gemini. Een eigen vragenlijst aanleveren kan op aanvraag. Eén A4, geleverd per mail. Kies je binnen 3 maanden alsnog een audit, dan gaat de €295 van de prijs af.",
          price: "295",
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "295",
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
            description: "Vaste prijs, excl. BTW.",
          },
        },
        {
          "@type": "Offer",
          name: "GEO-audit",
          description:
            "Complete GEO-audit: nieuwe teksten voor de site die AI goed kan lezen, een FAQ voor op je site, JSON-LD-code, platformspecifieke implementatiegids en een analyse waar buiten de site de grootste winst te halen valt. Inclusief nulmeting vooraf en nameting na 90 dagen.",
          price: "999",
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "999",
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
            description: "Vaste prijs, excl. BTW. Betaling 50/50.",
          },
        },
        {
          "@type": "Offer",
          name: "GEO-audit met inbouw",
          description:
            "De volledige GEO-audit, waarbij Foundable alles ook zelf op de website plaatst: de teksten, de JSON-LD-code, de titels en de omschrijvingen uit de implementatiegids, gevolgd door een nacheck. Werkt bij sites in een gangbaar CMS zoals WordPress, Wix of Squarespace. Gaat per mail, de klant geeft daarvoor toegang als medewerker en keurt de zichtbare teksten vooraf goed.",
          price: "1495",
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "1495",
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
            description: "Vaste prijs, excl. BTW. Betaling 50/50.",
          },
        },
        {
          "@type": "Offer",
          name: "GEO-audit met nazorg",
          description:
            "De volledige GEO-audit plus twee bijstuurrondes. Bij de nameting na 90 dagen loopt Foundable ook de site na en werkt de verbeterpunten meteen uit. Na 6 maanden volgt nog een ronde, met een nieuwe meting.",
          price: "1750",
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "1750",
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
            description: "Vaste prijs, excl. BTW. Betaling 50/50.",
          },
        },
      ],
    },
    {
      "@type": "Person",
      "@id": "https://www.foundable.nl/#quinten-orij",
      name: "Quinten Orij",
      url: "https://www.foundable.nl/over",
      sameAs: ["https://www.linkedin.com/in/quintenorij"],
      jobTitle: "Oprichter van Foundable, GEO-specialist",
      image: "https://www.foundable.nl/quinten.jpg",
      worksFor: { "@id": "https://www.foundable.nl/#organization" },
      knowsAbout: [
        "GEO",
        "Generative Engine Optimization",
        "AI-zichtbaarheid",
        "structured data",
      ],
    },
  ],
};
