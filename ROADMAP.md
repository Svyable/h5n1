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
