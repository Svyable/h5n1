# Research and engineering roadmap

Status: proposed targets, not demonstrated clinical efficacy or a promised cure.

## North star
Reduce the delay between trustworthy evidence becoming available and its responsible use by public-health and clinical institutions. Complement WHO GISRS and national surveillance rather than replacing them.

## Milestones
| Window | Deliverable | Acceptance gate |
|---|---|---|
| Days 1–14 | Source registry, evidence schema, governance and validation | All records have traceable source, dates, evidence category and review state; synthetic fixture tests pass |
| Days 15–30 | Aggregate surveillance observatory | Reproducible builds, date and case-definition labels, missingness explicit, no patient-level data |
| Days 31–60 | Human clinical evidence atlas | Every treatment claim links to primary clinical evidence or official guidance; population, limitations and uncertainty recorded |
| Days 61–90 | Preparedness and equitable access atlas | Resources organized by jurisdiction and scope; access gaps distinguished from unverified assumptions |
| Days 91–180 | Independently assessed release | Qualified clinical, epidemiology and biosecurity reviewers invited; issues and unresolved concerns disclosed; no unsupported efficacy claims |

## Workstreams
1. Evidence infrastructure: versioned structured metadata, deduplication, correction log, reproducible data exports.
2. Surveillance: official aggregate reports, dates, geography, reporting definitions, missingness and revisions. Never infer unreported infections from missing records.
3. Clinical evidence: summarize published human outcome studies and authoritative guidance; distinguish direct H5 evidence from indirect influenza evidence; never equate observational associations or computational predictions with efficacy.
4. Prevention and access: public vaccine policy, healthcare readiness, licensed product access and distribution barriers; no experimental design or pathogen manipulation.
5. Governance: privacy, licensing, transparency, institutional review and responsible disclosure.

## Metrics
- Source traceability: target 100% of released factual records.
- Freshness: target weekly check for each designated official source; record last successful check and failures.
- Evidence coverage: report counts by category, not an arbitrary count of purported cures.
- Correction latency: target triage within two working days of a credible report; publish dated corrections after verification.
- Review status: report reviewed, pending and disputed records separately.
- Preparedness impact: seek feedback from actual public-health and clinical professionals; do not equate downloads or citations with lives saved.

## Source anchors
- WHO influenza research agenda: https://www.who.int/publications/i/item/9789240125926
- WHO influenza clinical practice guidelines: https://www.who.int/publications/i/item/9789240097759/
- WHO surveillance objectives for human A(H5) infections: https://www.who.int/publications/i/item/B09337
- CDC clinical guidance: https://www.cdc.gov/bird-flu/hcp/clinicians-evaluating-patients/clinical-guidance-treatment.html
- WHO pandemic influenza preparedness framework: https://www.who.int/news-room/questions-and-answers/item/influenza-pandemic-influenza-preparedness-framework

## Boundaries
Open software, bibliographic metadata and privacy-preserving aggregate public-health evidence. Sensitive genomic material, pathogen optimization, reconstruction, experimental protocols and sequence analysis workflows are outside repository scope. Refer such work to authorized institutional programs. No patient-specific advice or autonomous clinical decisions.

## Outbreak Atlas observatory — priority implementation

The GitHub Pages interface in docs/ is now the main public delivery surface. See [PAGES.md](PAGES.md) for setup and QA status. v0.1 contains a dated, partial aggregate evidence snapshot, schematic region visualization, host filters, clinical resources, readiness resources and source registry.

Priority order: (1) verify Pages deployment and browser/accessibility behavior, (2) establish reproducible snapshot generation and objective CI gates, (3) expand country/region-level aggregate coverage from authoritative public sources and display coverage gaps explicitly, (4) add historical reporting windows and broad animal host layers, (5) build an independently reviewed clinical evidence atlas and preparedness resources. The goal is a planetary One Health observatory, not a predictive pathogen model or a live comprehensive outbreak map.

Track reporting completeness, date of source check, data scope and independent review status as first-class interface elements. Distinguish human cases, animal outbreaks and animal detections; never sum incompatible units or equate absence of reports with absence of disease.

## Timefield priority
Synchronize geographic view, host filters and temporal evidence with separate event and publication clocks. See [PLATFORM.md](PLATFORM.md). Prioritize verified historical aggregate coverage and an orbitable geographically accurate globe, not simulated spread.

## Deployment and evidence integrity
A manual GitHub Actions Pages workflow is staged for owner activation. Evidence Ledger now validates snapshots, presents dated evidence coverage and synchronizes selected-view provenance. Next: source verification and review, historical aggregate coverage, local geographic assets and real browser accessibility QA. Do not equate evidence-record counts with infections or incidence.

## v0.5 quality pass
Structured public guidance resources now distinguish clinical guidance, prevention, equitable access and preparedness policy, each with explicit limitations and review status. Improve actual browser behavior using the independent browser workflow, then expand sourced evidence and historical aggregate coverage with qualified review. No new disease incidence data or clinical efficacy estimates were inferred.

## v0.6 priorities
Publisher-page audits and historical coverage must be completed before a scientific release. The initial audit is partial. Next verify hosted browser and native Node runs, cache geographic assets, review source claims independently, and expand public aggregate evidence only when provenance and scope are documented. Pages activation remains owner-controlled.

## v0.7 build portability
Local geographic asset staging and reusable host presentation configuration implemented. Next verify hosted CI, complete the generic static shell, add offline preview packaging, and continue source review and aggregate evidence coverage. Pages remains owner-controlled.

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

## Robustness follow-up
Browser run 48208420058 installed Chromium on Ubuntu 24.04 and reached geographic recovery, but failed because the diagnostic assertion read text from a collapsed details element. The test now opens the diagnostic panel before asserting and exercises missing snapshot and no-JavaScript Global Access behavior. Snapshot failure disables dependent controls without hiding official resource links. Added `node scripts/doctor.mjs` for local file, metadata, interface and portable pack checks. `node scripts/doctor.mjs --require-map` additionally requires the staged map and matching attribution/hash manifest. Preflight is an engineering check, not scientific or medical validation. No Pages deployment requested.

## Camera and performance roadmap pass
Previous baseline confirmed: [native Node](https://github.com/Svyable/h5n1/actions/runs/48208791661) and [Chromium smoke](https://github.com/Svyable/h5n1/actions/runs/48208791802) passed. Camera longitude and latitude, bounded pixel-density quality, and display settings now serialize into share links. The map retains coarse regional markers only. Rendering quality is independent of evidence coverage; a low setting reduces canvas resolution, not data. System status measures CPU-side canvas draw duration and backing dimensions. The browser workflow now includes a reproducible synthetic geography benchmark and uploads its JSON report; see [PERFORMANCE.md](PERFORMANCE.md). Full geographic asset performance, actual physical GPU benchmarks, strict staged-map validation and Pages deployment remain outstanding. No new surveillance or clinical claims.

Next: verify the new browser run and benchmark; consider attributed Earth imagery only after an explicit asset/license and performance comparison. Add an evidence-source inspector and portable presentation presets. Keep public-health data scope unchanged until qualified review.

## Evidence reproducibility milestone
Previous native Node and Chromium+benchmark workflows passed ([Node](https://github.com/Svyable/h5n1/actions/runs/48210003350), [browser](https://github.com/Svyable/h5n1/actions/runs/48210003516)). Added `docs/evidence-receipt.mjs`: SHA-256 over exact snapshot bytes in secure contexts, dataset identity embedded in share links, visible mismatch/invalid/unavailable warnings, snapshot age label, per-record provenance disclosure and exportable JSON receipts with selected records, headline metrics, referenced sources and view state. A digest is an identity check, not a signature or proof of source accuracy. A mismatched link displays the current dataset, not a historical archive; the receipt preserves the selected content but is not a full snapshot or independently validated evidence. No changes to outbreak data, clinical claims or Pages activation. New unit and Chromium scenarios cover identity, missing provenance, receipt download and version mismatch. Next: verify these CI runs, review source claims independently, and add a signed/versioned archival release policy before claiming exact historical restoration.

## Cinematic Earth — presentation-only camera and lighting
Issue #2 adds a bounded 360 ms shortest-longitude eased camera for explicit orbit, focus and reset controls; direct input and URL restoration remain immediate, and reduced-motion preferences disable easing. Shared links store the commanded destination even mid-transition. Illustrative fixed lighting and a limb gradient add depth without external assets, new geographic precision, or a solar-time claim. No clinical or surveillance data or Pages configuration changes. Native and browser checks for this change are required before merge. Attributed imagery, real-map/device performance and further contextual inspector refinement remain outstanding.
