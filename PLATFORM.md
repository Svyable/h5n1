# Reusable outbreak intelligence architecture

H5N1 is the first disease-specific deployment. Working names (not trademark-cleared):

| Component | Contract | State |
|---|---|---|
| Outbreak Atlas | Globe and geographic reporting layers | Orbitable orthographic coastline view with schematic fallback |
| Timefield | Pure date filtering, replay and synchronized state | Implemented in docs/timefield.mjs |
| Host Spectrum | Broad human, animal and environmental categories | Filters implemented; coverage partial |
| Evidence Ledger | Source records, dates, evidence status and revisions | Snapshot validation, coverage ribbon and active sources implemented; revisions planned |
| Therapeutic Atlas | Published clinical evidence | Resource links; atlas planned |
| Readiness Index | Preparedness and equitable access evidence | Resource links; methodology planned |

## Temporal semantics

Event-year mode is a sparse retrospective chronology, not a complete historical spread series. Publication-date mode replays loaded reports on their source publication date, which is not an infection date. No invented interpolation, no backdating cumulative totals, no treating missing data as zero. Cumulative modes retain earlier evidence, not proof of ongoing infection. Undated records appear only if explicitly enabled at the latest snapshot. Geographic markers are broad regional evidence, never outbreak coordinates or transmission routes.

## Globe and state sharing

The disease-independent globe module uses Natural Earth 1:110m land boundaries via pinned world-atlas 2.0.2 data. No external executable code is loaded. The canvas is an orthographic geographic projection with drag/keyboard orbit, broad region picking, and a schematic fallback when the data request fails. Share links preserve date, clock, window, host, region and undated-context selection. Host coverage counts evidence records, not cases or incidence.

## Next build
- Geographic Earth coastline renderer implemented; next validate browser and touch behavior, add local basemap caching and optional attributed imagery.
- Shared time state for map, host coverage, historical series, source panel and shareable views.
- Add historical aggregate records with event interval, precision, publication date, revision, source and geographic scope. Separate case/outbreak/detection units and retrospective vs as-known-at-time views.
- Expand geographic and host coverage using authoritative public aggregate data; mark gaps, avoid extrapolation and detailed biological or outbreak-location data.
- Reusable modules independent of H5N1; adapters and disease vocabulary separate from shared UI. Validate with non-biological synthetic fixtures and documented source review.
- Verify browser, touch, keyboard, reduced motion, deployment and CI. No claim of comprehensive global surveillance until independently assessed.
