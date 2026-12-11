# Reusable outbreak intelligence architecture

H5N1 is the first disease-specific deployment. Working names (not trademark-cleared):

| Component | Contract | State |
|---|---|---|
| Outbreak Atlas | Globe and geographic reporting layers | Orbitable orthographic coastline view with schematic fallback |
| Timefield | Pure date filtering, replay and synchronized state | Implemented in docs/timefield.mjs |
| Host Spectrum | Broad human, animal and environmental categories | Filters implemented; coverage partial |
| Evidence Ledger | Source records, dates, evidence status and revisions | Snapshot validation, coverage ribbon and active sources implemented; revisions planned |
| Therapeutic Atlas | Published clinical evidence | Structured official guidance library; independent clinical review and direct human evidence atlas pending |
| Readiness Index | Preparedness and equitable access evidence | Structured preparedness resources; no readiness score computed |

## Temporal semantics

Event-year mode is a sparse retrospective chronology, not a complete historical spread series. Publication-date mode replays loaded reports on their source publication date, which is not an infection date. No invented interpolation, no backdating cumulative totals, no treating missing data as zero. Cumulative modes retain earlier evidence, not proof of ongoing infection. Undated records appear only if explicitly enabled at the latest snapshot. Geographic markers are broad regional evidence, never outbreak coordinates or transmission routes.

## Globe and state sharing

The disease-independent globe module uses Natural Earth 1:110m land boundaries via pinned world-atlas 2.0.2 data staged during the manual release build. Browser requests use a same-origin asset; no third-party executable code is loaded. The canvas is an orthographic geographic projection with drag/keyboard orbit, broad region picking, and a schematic fallback when the data request fails. Share links preserve date, clock, window, host, region and undated-context selection. Host coverage counts evidence records, not cases or incidence.

## Next build
- Geographic Earth coastline renderer implemented; next validate browser and touch behavior, add local basemap caching and optional attributed imagery.
- Shared time state for map, host coverage, historical series, source panel and shareable views.
- Add historical aggregate records with event interval, precision, publication date, revision, source and geographic scope. Separate case/outbreak/detection units and retrospective vs as-known-at-time views.
- Expand geographic and host coverage using authoritative public aggregate data; mark gaps, avoid extrapolation and detailed biological or outbreak-location data.
- Reusable modules independent of H5N1; adapters and disease vocabulary separate from shared UI. Validate with non-biological synthetic fixtures and documented source review.
- Verify browser, touch, keyboard, reduced motion, deployment and CI. No claim of comprehensive global surveillance until independently assessed.

## Shared view-state and export
`docs/view-state.mjs` validates share parameters and encodes selected aggregate records as CSV with spreadsheet formula-injection protection. `docs/globe.mjs` coalesces redraws into animation frames and supports high-DPI output. Dataset schema v1 includes disease metadata and separately classified guidance resources. Global totals are hidden when a region or host filter is selected to avoid misleading scope.

## Evidence audit and navigation
The source registry separates publication dates from dated publisher-page checks. The clinical guidance library is searchable. Timefield supports jumping to existing dated records as well as continuous calendar scrubbing; selected-period headline metrics respect publication boundaries. No historical disease counts are inferred.

## Portability boundary
Presentation data is loaded from the snapshot; shared application, stylesheet, globe, time, and evidence modules are separate. Static HTML still contains H5N1-specific fallback copy and resource links; a fully configurable shell remains a later milestone. The public-domain geographic asset is validated and packaged at build time with attribution and a content hash.

## Global Access — worldwide public usefulness
The new [Global Access page](docs/global.html) links all six WHO administrative regions, official WHO fact sheets in six languages, role-specific prevention/preparedness pathways and global One Health institutions. It is a text-first, printable, no-JavaScript public resource and has a reusable [directory JSON](docs/global-directory.json). Publisher pages and regional office listings were checked on 2026-11-30; this is not independent clinical validation, a comprehensive local ministry directory, or a guarantee of availability. WHO administrative regions are distinct from the globe's broad geographic reporting bins. No new outbreak incidence estimates or sensitive biological data were added. Next: native-language UI review with qualified translators, national-authority directory coverage, accessible browser testing and periodic link checks.

## v0.10 global access and offline directory
Added six official publisher links for Chile, France, Indonesia, Mexico and New Zealand; 17 direct resources now span 14 countries/territories. Added a no-script multilingual navigation page and a self-contained printable HTML directory with source URLs. Only navigation labels are draft translations; medical content remains at original publishers. The resource pack saves links, not external medical documents, and needs connectivity to open those links. Existing sources were not all rechecked; new publisher pages were located via web search on 2026-12-01. Native-speaker review, clinical review, link uptime, hosted browser and Pages verification remain pending. No deployment requested.

## Resilient presentation runtime
See [issue #1](https://github.com/Svyable/h5n1/issues/1). Geographic asset lifecycle is separate from curated snapshot data, with abortable and generation-guarded retries. Display controls are serialized separately from evidence selection, and the same controls apply to the fallback. The existing text-first resource directory remains independent of map assets. No upstream surveillance integrations are adopted.

## Camera and performance roadmap pass
Previous baseline confirmed: [native Node](https://github.com/Svyable/h5n1/actions/runs/48208791661) and [Chromium smoke](https://github.com/Svyable/h5n1/actions/runs/48208791802) passed. Camera longitude and latitude, bounded pixel-density quality, and display settings now serialize into share links. The map retains coarse regional markers only. Rendering quality is independent of evidence coverage; a low setting reduces canvas resolution, not data. System status measures CPU-side canvas draw duration and backing dimensions. The browser workflow now includes a reproducible synthetic geography benchmark and uploads its JSON report; see [PERFORMANCE.md](PERFORMANCE.md). Full geographic asset performance, actual physical GPU benchmarks, strict staged-map validation and Pages deployment remain outstanding. No new surveillance or clinical claims.

## Evidence reproducibility milestone
Previous native Node and Chromium+benchmark workflows passed ([Node](https://github.com/Svyable/h5n1/actions/runs/48210003350), [browser](https://github.com/Svyable/h5n1/actions/runs/48210003516)). Added `docs/evidence-receipt.mjs`: SHA-256 over exact snapshot bytes in secure contexts, dataset identity embedded in share links, visible mismatch/invalid/unavailable warnings, snapshot age label, per-record provenance disclosure and exportable JSON receipts with selected records, headline metrics, referenced sources and view state. A digest is an identity check, not a signature or proof of source accuracy. A mismatched link displays the current dataset, not a historical archive; the receipt preserves the selected content but is not a full snapshot or independently validated evidence. No changes to outbreak data, clinical claims or Pages activation. New unit and Chromium scenarios cover identity, missing provenance, receipt download and version mismatch. Next: verify these CI runs, review source claims independently, and add a signed/versioned archival release policy before claiming exact historical restoration.
