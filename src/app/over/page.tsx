import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { verschenen } from "@/content/verschenen";

export const metadata: Metadata = {
  title: "Over Foundable · GEO-specialist in Amsterdam",
  description:
    "Foundable helpt gevestigde experts en gespecialiseerde dienstverleners vindbaar worden voor AI. Opgericht door Quinten Orij vanuit Amsterdam.",
  alternates: {
    canonical: "/over",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "Foundable",
    url: "https://www.foundable.nl/over",
    title: "Over Foundable · GEO-specialist in Amsterdam",
    description:
      "Foundable helpt gevestigde experts en gespecialiseerde dienstverleners vindbaar worden voor AI. Opgericht door Quinten Orij vanuit Amsterdam.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://www.foundable.nl/over#aboutpage",
  url: "https://www.foundable.nl/over",
  name: "Over Foundable",
  mainEntity: { "@id": "https://www.foundable.nl/#quinten-orij" },
};

export default function OverPage() {
  return (
    <>
      <JsonLd data={aboutPageSchema} />
      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-bg">
        <div className="aurora" aria-hidden="true">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
        </div>
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-navy leading-tight">
            Wie er achter Foundable zit
          </h1>
        </div>
      </section>

      {/* Over Quinten */}
      <section className="py-16 sm:py-20 bg-bg-alt">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
            <div className="flex-shrink-0">
              <Image
                src="/quinten.jpg"
                alt="Quinten Orij, oprichter van Foundable"
                width={256}
                height={256}
                className="rounded-full w-64 h-64 object-cover object-[center_20%]"
                priority
              />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-navy">
                Over Quinten
              </h2>
              <div className="mt-4 space-y-4 text-text-light leading-relaxed">
                <p>
                  Mijn naam is Quinten Orij, oprichter van Foundable. Ik kom uit
                  een echt ondernemersgezin. Starten is bij ons gewoon
                  iets wat je doet. Op mijn 16e schreef ik me in bij de KvK, nu
                  draait Foundable volop.
                </p>
                <p>
                  Het idee ontstond toen mijn moeder vroeg of ze beter vindbaar
                  kon worden via AI. Ik was zelf al vanaf het begin intensief
                  met AI bezig en dit leek me een mooie uitdaging. Dus die ben
                  ik aangegaan.
                </p>
                <p>
                  Daarna hoorde ik van meer ondernemers om me heen dat ze
                  hetzelfde wilden. Dat enthousiasme maakte duidelijk dat er
                  iets was. Zo is Foundable geboren.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verschenen in */}
      <section
        id="verschenen-in"
        className="py-16 sm:py-20 bg-bg scroll-mt-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">
            Verschenen in
          </h2>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {verschenen.map((stuk) => (
              <li key={stuk.link.url} className="py-6">
                <h3 className="text-lg font-bold text-navy">{stuk.titel}</h3>
                <p className="mt-1 text-sm text-text-light">{stuk.waar}</p>
                <p className="mt-3 text-text-light leading-relaxed">
                  {stuk.samenvatting}
                </p>
                <a
                  href={stuk.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-navy underline hover:text-accent transition-colors"
                >
                  {stuk.link.tekst}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Over Foundable */}
      <section className="py-16 sm:py-20 bg-bg-alt">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">
            Over Foundable
          </h2>
          <div className="mt-4 space-y-4 text-text-light leading-relaxed">
            <p>
              Foundable is gevestigd in Amsterdam en helpt Nederlandse
              bedrijven vindbaar worden voor AI. Geen vage adviezen en geen
              moeilijke techniek, maar een compleet pakket dat klaar is om
              te plaatsen: de teksten en de code zijn al gemaakt.
            </p>
            <p>
              Na onze audit is je site voor AI een stuk beter te begrijpen.
            </p>
            <p className="text-navy font-medium">
              Heb je een vraag of loop je ergens vast? E&eacute;n berichtje en
              ik kijk met je mee.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 bg-bg">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <Link
            href="/werkwijze"
            className="glow-accent inline-flex items-center justify-center rounded-lg bg-accent px-8 py-4 text-lg font-semibold text-white hover:bg-accent-hover"
          >
            Bekijk hoe het werkt
          </Link>
        </div>
      </section>
    </>
  );
}
