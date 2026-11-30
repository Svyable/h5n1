# Reusable outbreak intelligence architecture

H5N1 is the first disease-specific deployment. Working names (not trademark-cleared):

| Component | Contract | State |
|---|---|---|
| Outbreak Atlas | Globe and geographic reporting layers | Schematic regional view; geographic 3D renderer planned |
| Timefield | Pure date filtering, replay and synchronized state | Implemented in docs/timefield.mjs |
| Host Spectrum | Broad human, animal and environmental categories | Filters implemented; coverage partial |
| Evidence Ledger | Source records, dates, evidence status and revisions | Source display implemented; revision ledger planned |
| Therapeutic Atlas | Published clinical evidence | Resource links; atlas planned |
| Readiness Index | Preparedness and equitable access evidence | Resource links; methodology planned |

## Temporal semantics

Event-year mode is a sparse retrospective chronology, not a complete historical spread series. Publication-date mode replays loaded reports on their source publication date, which is not an infection date. No invented interpolation, no backdating cumulative totals, no treating missing data as zero. Cumulative modes retain earlier evidence, not proof of ongoing infection. Undated records appear only if explicitly enabled at the latest snapshot. Geographic markers are broad regional evidence, never outbreak coordinates or transmission routes.

## Next build
- True orbitable geographic Earth with independently licensed and attributed imagery/basemap, globe picking and 2D accessible fallback.
- Shared time state for map, host coverage, historical series, source panel and shareable views.
- Add historical aggregate records with event interval, precision, publication date, revision, source and geographic scope. Separate case/outbreak/detection units and retrospective vs as-known-at-time views.
- Expand geographic and host coverage using authoritative public aggregate data; mark gaps, avoid extrapolation and detailed biological or outbreak-location data.
- Reusable modules independent of H5N1; adapters and disease vocabulary separate from shared UI. Validate with non-biological synthetic fixtures and documented source review.
- Verify browser, touch, keyboard, reduced motion, deployment and CI. No claim of comprehensive global surveillance until independently assessed.
