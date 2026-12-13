# A*E Systems website

Statische, zweisprachige Unternehmenswebsite für **A\*E Systems — Software & Systems Engineering** unter [elshani.info](https://elshani.info).

Die Website basiert konzeptionell und strukturell auf dem Open-Source-Template [AstroWind](https://github.com/arthelokyo/astrowind) (MIT). Demo-Seiten, Blog, CMS, Analytics und nicht benötigte Integrationen wurden entfernt. Das Ergebnis ist ein schlanker statischer Astro-Build ohne Backend und Datenbank.

## Technik

- Astro 7 und TypeScript
- Tailwind CSS 4
- statische Ausgabe nach `dist/`
- Deutsch unter `/`, Englisch unter `/en`
- Sitemap, Canonical-/Hreflang-Tags, Open Graph und JSON-LD
- Light/Dark Mode ohne externe Bibliothek
- keine Cookies, Webfonts, Stockfotos oder Tracking-Skripte

## Voraussetzungen

- Node.js 22.22.3 oder neuer
- npm 10 oder neuer

## Installation und Entwicklung

```bash
npm install
npm run dev
```

Die Entwicklungsseite läuft standardmäßig unter `http://localhost:4321`.

## Prüfung und Build

```bash
npm run check
npm run format:check
npm run build
npm run preview
```

`npm run build` erzeugt die vollständig statische Website in `dist/`.

## Deployment auf bestehendes Webhosting

1. Produktionsbuild mit `npm run build` erstellen.
2. Den **Inhalt** von `dist/` per SFTP, SCP oder Deployment-Tool in das Webroot der Domain `elshani.info` hochladen.
3. Sicherstellen, dass der Webserver unbekannte Dateien normal mit HTTP 404 beantwortet und HTTPS aktiv ist.
4. `https://elshani.info/sitemap-index.xml`, deutsche und englische Navigation sowie die 404-Seite prüfen.

Es wird kein Node.js-Prozess auf dem Zielserver benötigt. Nur die Dateien aus `dist/` werden veröffentlicht.

## Inhalte pflegen

Zentrale Inhalte befinden sich in [`src/data/site.ts`](src/data/site.ts):

- Leistungsbereiche inklusive DE/EN-Texten und Slugs
- Projekte
- Technologiegruppen
- Navigation, Bezeichnungen und statische Routen

Neue Leistungsbereiche werden dort ergänzt und automatisch in Übersichten, Unterseiten, Sitemap und strukturierten Daten ausgegeben. Layout und wiederverwendbare Bausteine liegen in `src/components/`, das globale Layout in `src/layouts/SiteLayout.astro`.

## Vor dem Livegang bestätigen

Die bereitgestellten Ausgangsdaten enthalten keine vollständige ladungsfähige Anschrift und keine bestätigte Kontaktadresse. Deshalb müssen vor Veröffentlichung zwingend geprüft bzw. ergänzt werden:

- vollständige Straßenanschrift im deutschen und englischen Impressum
- Funktionsfähigkeit von `info@elshani.info`
- Datenschutzerklärung gegen den tatsächlich gewählten Hostinganbieter und dessen Logfile-Speicherdauer
- fachliche Richtigkeit der allgemeinen Projekt- und Leistungsbeschreibung

Die betreffenden Stellen sind im Quelltext und auf den Recht-/Kontaktseiten bewusst sichtbar gekennzeichnet; es wurden keine Angaben erfunden.

## Lizenzhinweis

Die ursprüngliche AstroWind-Basis steht unter der MIT-Lizenz. Der Lizenztext bleibt in [`LICENSE.md`](LICENSE.md) erhalten.
