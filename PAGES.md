# Outbreak Atlas — GitHub Pages implementation

The static site is in docs/. Choose Settings → Pages → Source: GitHub Actions, then Actions → Publish Outbreak Atlas → Run workflow on main. The workflow is manual-only and does not enable Pages itself. Alternatively use Deploy from a branch, main, /docs; do not use both deployment modes. The expected project URL after GitHub confirms deployment is https://svyable.github.io/h5n1/. Pages enablement and live deployment have not been verified.

## v0.1
Responsive, dependency-free dashboard, schematic interactive regional globe, host/region filters, clinical and readiness resources, source registry and downloadable aggregate snapshot. No geographic precision, patient records or live data. The initial data is curated, not a complete survey. Global totals and US totals differ in scope and are not summed.

## Next milestones
- M1: extend the single snapshot schema and CI checks, verify source links and keyboard/mobile behavior.
- M2: create region-level and broad host-category public reporting adapters with documented source terms, missingness, revision tracking and human review. Never substitute missing records for zero.
- M3: expand existing time-window filters with aggregate historical trends, reporting coverage panels and conservation impact evidence; no predictive pathogen capability or transmission-route analysis.
- M4: add independently assessed clinical literature, official prevention and readiness guidance, and access barriers.
- M5: independent clinical, veterinary, epidemiology and biosecurity review before presenting the system as a comprehensive evidence service.

Public site does not publish pathogen sequences, genetic analyses, experimental protocols, individual patient records or detailed outbreak locations. Scope is aggregate public-health information.

## QA status
Initial static implementation. Browser, accessibility and deployment tests are not yet run. The interface now loads snapshot.json directly. Fourteen temporal logic assertions passed against the committed module and dataset in a JavaScript harness; the Node test file and browser deployment remain to be verified.

## Temporal interface
Timefield now reads snapshot.json directly and replays sparse historical event years or dated source reports. Historical replay does not assert active infection or complete geographic coverage. Run `node tests/timefield.test.mjs` for temporal filtering checks; browser and deployment tests remain pending.

## Geographic renderer and shareable views

The globe now has an orbitable orthographic coastline layer, sourced from [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) via [world-atlas](https://github.com/topojson/world-atlas) version 2.0.2. Basemap loading failure retains the labeled schematic fallback. Regional markers are illustrative reporting-region centers. Host coverage counts loaded records. Share links preserve temporal and host/region state, not camera angle. Ten projection/decoding assertions passed against the committed module in a JavaScript harness, and static DOM ID checks found no missing references. Browser, actual CDN fetch, Pages and GitHub Actions remain unverified.

## Evidence Ledger
The page validates snapshot metadata before rendering. The timeline ribbon shows loaded records per dated period, filtered by host and region, and clicks update the shared timeline. The active source panel shows only sources supporting selected records. The manual Pages workflow runs tests before uploading the docs artifact; no deployment has been triggered.

## v0.5 QA and accessibility
Added high-DPI globe rendering, reduced-motion CSS, skip link, validated shared state, selected-record CSV export, structured public guidance records and browser smoke workflow. Re-ran 34 prior logic assertions; 8 new view-state assertions passed using a URLSearchParams test double in a JavaScript harness. Native Node test execution and Playwright workflow results are not yet verified. The smoke test uses synthetic geographic data and checks fallback separately; it does not validate the actual CDN. Pages remains owner-controlled and no publish run was requested.

## v0.6 evidence and release integrity
Added source verification metadata, separate library revision date, source audit panel, clinical guidance search and next/previous dated-record navigation. Fixed headline totals so selected-period mode no longer carries previous publication totals into an empty day. Five publisher pages were located and checked for title/broad scope on 2026-11-30; other source checks remain unrecorded, and independent review is pending. Re-executed 37 assertions from the release, temporal and ledger suites in a JavaScript harness; static script and DOM-reference checks passed. Extended Playwright scenarios for search, dated navigation and CSV export; hosted execution and actual browser rendering remain unverified. No Pages activation or publish run requested.

## v0.7 portability and geographic assets
The static application now uses separate `docs/app.mjs`, `docs/atlas.css`, `docs/presentation.mjs`, and `docs/basemap.mjs` modules. Host presentation is configured in snapshot.json, with unknown loaded categories retained rather than silently dropped. The manual Pages build runs `node scripts/stage-basemap.mjs`, which fetches pinned public-domain Natural Earth geography, validates the topology and records its SHA-256 and attribution before packaging it with the site. Runtime map requests are same-origin only. Local development can run the staging script manually; without a staged asset, the labeled schematic fallback remains available. Branch-based Pages deployment does not stage the asset automatically; prefer the manual Actions workflow. The geographic download and actual hosted build have not been executed in this development session. 122 portability and 10 geographic assertions passed in an adapted JavaScript harness; native Node/browser and hosted CI remain outstanding. No deployment requested.

## Global Access — worldwide public usefulness
The new [Global Access page](docs/global.html) links all six WHO administrative regions, official WHO fact sheets in six languages, role-specific prevention/preparedness pathways and global One Health institutions. It is a text-first, printable, no-JavaScript public resource and has a reusable [directory JSON](docs/global-directory.json). Publisher pages and regional office listings were checked on 2026-11-30; this is not independent clinical validation, a comprehensive local ministry directory, or a guarantee of availability. WHO administrative regions are distinct from the globe's broad geographic reporting bins. No new outbreak incidence estimates or sensitive biological data were added. Next: native-language UI review with qualified translators, national-authority directory coverage, accessible browser testing and periodic link checks.

## v0.9 local authority access
Global Access now includes 11 direct official resources across nine countries/territories, with language and publisher labels, optional local-only search and category filters, printable static HTML and international directory fallbacks. Publisher pages were located via web search on 2026-12-01; independent review and actual link uptime remain unverified. This is a starter directory, not comprehensive national coverage. No outbreak data, location permissions or patient information are collected. Next expand by underrepresented region and validate translations and browser accessibility.

## v0.10 global access and offline directory
Added six official publisher links for Chile, France, Indonesia, Mexico and New Zealand; 17 direct resources now span 14 countries/territories. Added a no-script multilingual navigation page and a self-contained printable HTML directory with source URLs. Only navigation labels are draft translations; medical content remains at original publishers. The resource pack saves links, not external medical documents, and needs connectivity to open those links. Existing sources were not all rechecked; new publisher pages were located via web search on 2026-12-01. Native-speaker review, clinical review, link uptime, hosted browser and Pages verification remain pending. No deployment requested.

## v0.11 directory maintenance
Public resource directory cards, regional offices, institutional links, language navigation and the standalone Fieldpack body now regenerate deterministically from their JSON registries. Run `node scripts/generate-directories.mjs` after editing metadata; `node scripts/generate-directories.mjs --check` detects stale generated sections. CI and the manual Pages release workflow run the consistency gate. Metadata checks cover duplicate IDs, date format, HTTPS URL syntax, resource category and locale consistency. Eleven generator assertions passed in a JavaScript harness, including regeneration, escaping and invalid input checks. Actual URL availability, native Node and hosted CI runs are not verified by this harness. No new surveillance or clinical claims or deployment changes were made. The 17-resource, 14-country/territory directory remains incomplete.

## Robustness reference pass — 8 December 2026
Architecture inspiration: [God's Eye View README](https://github.com/bilawalsidhu/gods-eye-view), [performance baseline](https://github.com/bilawalsidhu/gods-eye-view/blob/main/docs/PERFORMANCE.md), and [data attribution](https://github.com/bilawalsidhu/gods-eye-view/blob/main/DATA_SOURCES.md). Adopt independent asset lifecycle, explicit fallback, display presets and reproducible view links without importing upstream code, imagery, surveillance layers or branding. Map retries are race-safe and preserve the evidence selection; graticule, labels and markers are presentation-only. System status distinguishes the local map from the curated evidence snapshot. Browser coverage includes synthetic basemap failure/recovery and Global Access search. The initial post-change Node workflow passed, but the browser workflow failed before execution because pinned Playwright 1.56.1 does not support ubuntu-26.04. Pin the browser runner to ubuntu-24.04 and verify the subsequent run. No Pages activation or new outbreak surveillance data requested. Scope: issue #1.
