import type { MetadataRoute } from "next";
import { artikelen } from "@/content/kennis";
import { dienstPaginas } from "@/content/diensten";

const base = "https://www.foundable.nl";

/* Laatste inhoudelijke wijziging per vaste pagina. Alleen bijwerken bij een
   echte wijziging, dan weet Google dat opnieuw ophalen zin heeft. Een kale
   datum, zodat hij nooit in de toekomst ligt. */
const paginasBijgewerkt: Record<string, string> = {
  "": "2026-12-07",
  "/werkwijze": "2026-12-07",
  "/cases": "2026-12-07",
  "/kennis": "2026-12-07",
  "/over": "2026-11-01",
  "/start": "2026-12-07",
  "/contact": "2026-11-01",
  "/privacy": "2026-11-01",
};

export default function sitemap(): MetadataRoute.Sitemap {
  /* De vaste pagina's komen uit het lijstje hierboven. Zo kan er geen pagina
     zonder datum in de sitemap staan. */
  const paginas: MetadataRoute.Sitemap = Object.entries(paginasBijgewerkt).map(
    ([path, bijgewerkt]) => ({
      url: `${base}${path}`,
      lastModified: bijgewerkt,
      changeFrequency: "monthly",
      priority: path === "" ? 1 : 0.7,
    }),
  );

  const kennisArtikelen: MetadataRoute.Sitemap = artikelen.map((a) => ({
    url: `${base}/kennis/${a.slug}`,
    lastModified: a.bijgewerkt ?? a.gepubliceerd,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  /* Dienstpagina's: elk beantwoordt een koopvraag, zoals "GEO-bureau" of
     "GEO-bureau Amsterdam". Even zwaar als de vaste pagina's. */
  const diensten: MetadataRoute.Sitemap = dienstPaginas.map((d) => ({
    url: `${base}/${d.slug}`,
    lastModified: d.bijgewerkt,
    changeFrequency: "monthly",
    priority: d.slug === "geo-bureau" ? 0.9 : 0.7,
  }));

  return [...paginas, ...diensten, ...kennisArtikelen];
}
