import type { Locale } from "@/lib/content";
import { APP_STORE_URLS, BOOK_SITE, PRODUCT_SITES } from "@/lib/links";
import { SITE_URL } from "@/lib/seo";

const ORG_ID = `${SITE_URL}/#organization`;

// Nur belegte Felder. Keine Bewertungen, keine ISBN/Preise (stehen nirgends
// im Repo). CoParents: Anbieter im Store ist nicht Werle Technologies, daher ohne author.
export function homeJsonLd(locale: Locale) {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Werle Technologies",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    sameAs: ["https://www.linkedin.com/company/werle-technologies/"],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Werle Technologies",
    url: SITE_URL,
    inLanguage: locale === "de" ? "de-DE" : "en-US",
    publisher: { "@id": ORG_ID },
  };
  const book = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "Bechterew unter Kontrolle",
    author: { "@type": "Person", name: "Patrick Werle" },
    image: `${SITE_URL}/images/buch-cover.jpg`,
    inLanguage: "de",
    url: BOOK_SITE,
  };
  const app = (name: string, url: string, subdomain: string) => ({
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name,
    url: subdomain,
    installUrl: url,
    applicationCategory: "GameApplication",
    operatingSystem: "iOS",
    author: { "@id": ORG_ID },
  });
  const coparents = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "CoParents",
    url: PRODUCT_SITES.coparents,
    installUrl: APP_STORE_URLS.coparents,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS",
  };
  return [
    org,
    website,
    book,
    app("Pulse Gate: Echo Shift", APP_STORE_URLS.pulsegate, "https://pulsegate.werle.app"),
    app("Das Verhör", APP_STORE_URLS.alibi, "https://verhoer.werle.app"),
    app("JellyCut", APP_STORE_URLS.jellycut, "https://jellycut.werle.app"),
    coparents,
  ];
}
