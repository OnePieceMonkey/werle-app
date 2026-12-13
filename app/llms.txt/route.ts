import {
  APP_STORE_URLS,
  BOOK_LINKS,
  BOOK_SITE,
  COPARENTS_APP_STORE,
  COPARENTS_SITE,
  PRODUCT_SITES,
} from "@/lib/links";
import { SITE_URL } from "@/lib/seo";

// llms.txt (llmstxt.org): short Markdown map of the site for AI assistants.
// Links come from lib/links.ts so the file never drifts from the page.
// Google ignores it; it only helps assistants that read it.
export const dynamic = "force-static";

export function llmsText(): string {
  return `# Werle Technologies

> Apps, Spiele und ein Sachbuch von Patrick Werle aus Minden. Drei Spiele und eine Familien-App im App Store, dazu das Buch „Bechterew unter Kontrolle“ als E-Book und Taschenbuch.

Englische Fassung der Startseite: ${SITE_URL}/en

## Buch

- [Bechterew unter Kontrolle](${BOOK_SITE}): Erfahrungsbericht und Ratgeber zu Morbus Bechterew. Ernährung, Bewegung, 30-Tage-Plan und 25 Rezepte. Mein Weg durch 20 Jahre Morbus Bechterew.
- [Kindle (Amazon)](${BOOK_LINKS.kindle})
- [Taschenbuch (Amazon)](${BOOK_LINKS.paperback})
- [Apple Books](${BOOK_LINKS.appleBooks})
- [Tolino (Thalia)](${BOOK_LINKS.tolino})

## Apps im App Store

- [Das Verhör](${APP_STORE_URLS.alibi}): Krimi-Rätsel, ein Fall pro Tag, weltweit derselbe. Drei Verdächtige, vierzehn Fragen. Gesucht sind der Täter und der Widerspruch, der ihn überführt. Website: ${PRODUCT_SITES.alibi}
- [JellyCut](${APP_STORE_URLS.jellycut}): Früchte aus Wackelpudding mit dem Messer schneiden, jedes Stück wackelt weiter. Drei Minuten gratis, dann ein kleiner Einmalkauf. Keine Werbung. Website: ${PRODUCT_SITES.jellycut}
- [Pulse Gate: Echo Shift](${APP_STORE_URLS.pulsegate}): Timing-Spiel mit 200 Leveln. Ein Antippen legt den Winkel fest, der Puls muss durch die Gates. Website: ${PRODUCT_SITES.pulsegate}
- [CoParents](${COPARENTS_APP_STORE}): App für getrennte Eltern. Wechselkalender, Ausgaben teilen, Übergaben planen, Chat. Website: ${COPARENTS_SITE}

## Über Patrick Werle

- [Startseite](${SITE_URL}): Über 15 Jahre Zahntechnik mit digitalen Abläufen (CAD/CAM, Intraoralscan, 3D-Druck). Baut Software, die Regelwerke in prüfbaren Code übersetzt. Projekte, Zusammenarbeit und Kontakt.

## Optional

- [Impressum](${SITE_URL}/impressum)
- [Datenschutz](${SITE_URL}/datenschutz)
`;
}

export function GET(): Response {
  return new Response(llmsText(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
