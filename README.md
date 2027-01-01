# The Business Algorithm — Classic

Private preview for India. Open TBA-Classic.html directly in a browser. The embedded fonts, illustrations, articles, calculators and Three.js globe work offline. Publisher photos require internet access. The page requests images directly from publisher hosts without sending the referring page. Blocked photos revert to TBA art. Outbound articles open on the publisher’s site and may require subscriptions.

## Build and test

Node.js 22 or later. The compiled globe and local fonts are checked in so a normal build needs no dependency installation.

    npm test
    node refresh.cjs

The first command builds site/ and the single HTML edition, then runs offline checks. The second reads external sources and rebuilds both editions. To keep a private local build updated, run node refresh.cjs --watch. Reopen your local file to see a new edition. The Node local server refreshes all reachable feeds every 15 minutes, including when no page is open. Browser news panels check the new snapshot and Akashvani every 15 minutes when visible. Python serves the downloaded snapshot and does not run the Node refresh process. The repository snapshot is refreshed by a scheduled task. An already downloaded copy does not receive repository code changes; use the Node server for fresh news or download the latest ZIP.

## Editorial workflow

Edit stories/*.txt as JSON and configure src/desks.json, src/sources.json and src/edition.json. Only approved stories are included. Change social destinations in src/socials.json. The footer and menu show the same official links. All eight main tools appear beside their topics. The additional checks live on topic and tools pages.

src/feed.js contains domain validation, filtering and topic rules. refresh.cjs combines news, official notices and the ECB reference via Frankfurter. site/news.json is a static snapshot. Publisher headlines retain their attribution. Feed classifications can be wrong. Seen denotes observation time when the publisher omits a date. Archived figures have their own dates. Check publisher permissions before any public distribution, especially for headlines, images and restricted RSS feeds. Some RBI links may time out. Do not treat cached values as live quotes.

## Design and motion

Newsreader and Source Sans 3 are local fonts. The globe uses Three.js vectors, transforms and curves projected into Canvas 2D. Dots represent Natural Earth land from world-atlas. Routes are decorative and do not encode freight volumes. Reduced motion freezes the graphic. A ship illustration appears if the script cannot start. To edit the globe source or regenerate the font assets run npm ci and node prepare.mjs followed by npm test. Asset licenses are included under site/assets.

## Local preview (Windows, macOS, Linux)

The generated site is included. Download or clone the repository and open the folder.
On Windows, double-click Start-TBA.cmd. It uses installed Node.js or Python 3.
Alternatively run `npm start` (Node.js 22+) or `python server.py` (Python 3).
Keep the server running, then open http://127.0.0.1:4173/ in your browser.
The address points to the device running the server. You can also open TBA-Classic.html directly.
No package installation is needed for the local preview. No website hosting is configured.
