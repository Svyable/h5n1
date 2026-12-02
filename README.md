# H5N1 — Open-source pandemic defense

**Prepare for the pandemic before the pandemic exists.**

Our mission is to reduce the time between the emergence of an influenza pandemic threat and the availability of safe, effective, globally accessible treatment. We aim to strengthen human biosecurity through open software, transparent clinical evidence, public-health surveillance and international cooperation.

H5N1 is an established zoonotic threat. Sustained human-to-human transmission has not been established. Existing antivirals are recommended by public-health authorities; a universally effective cure has not been demonstrated. The project is a preparedness and evidence initiative, not a claim to have developed a cure.

## Research pillars

1. Global surveillance: aggregate official outbreak reporting and risk assessments.
2. Genomic surveillance governance: document reporting programs, provenance, access policies and oversight; defer sensitive sequence handling to authorized public-health institutions.
3. Therapeutic evidence: assess published clinical evidence and official treatment guidance.
4. Immunological defense: monitor publicly reported vaccine research and clinical findings.
5. Clinical readiness: organize authoritative clinical and public-health guidance.
6. Global accessibility: identify barriers to equitable access to validated prevention and treatment.

## Initial deliverables

- A versioned source registry and aggregate outbreak timeline.
- A living clinical evidence index, distinguishing guidelines, human clinical research and unvalidated hypotheses.
- A public preparedness dashboard using aggregate, non-identifiable data.
- A register of unanswered public-health questions and evidence gaps.
- A contributor policy and responsible disclosure process informed by WHO biorisk guidance.

## Evidence and safety

Cite primary sources, record publication and retrieval dates, distinguish observations from interpretations, and disclose uncertainty. Never imply that computational predictions establish clinical efficacy. Clinical recommendations must defer to qualified professionals and relevant health authorities. Do not publish patient identifiers, pathogen sequence collections, pathogen modification or reconstruction instructions, or experimental workflows that could increase pathogen capabilities. Refer sensitive research and data access decisions to qualified institutional biosafety and biosecurity oversight. Use synthetic non-biological fixtures for software testing.

## Authoritative starting sources

- [CDC: H5 bird flu current situation](https://www.cdc.gov/bird-flu/situation-summary/)
- [CDC: November 23, 2026 update](https://www.cdc.gov/bird-flu/spotlights/bird-flu-update-11232026.html)
- [CDC: clinical antiviral guidance](https://www.cdc.gov/bird-flu/hcp/clinicians-evaluating-patients/interim-guidance-treatment-humans.html)
- [WHO: avian and other zoonotic influenza](https://www.who.int/en/news-room/fact-sheets/detail/influenza-%28avian-and-other-zoonotic%29)
- [WHO: November 2026 disease outbreak report](https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON629)
- [WHO: responsible use of the life sciences](https://www.who.int/publications/i/item/9789240056107)

## Status

Founding charter; implementation and independent expert review remain outstanding. Not medical advice or a substitute for clinical care.

## Outbreak Atlas — public observatory

The [static GitHub Pages implementation](docs/index.html) is committed. It brings human and animal reporting into an interactive region/host interface with dated aggregate evidence, treatment and preparedness resources, and source provenance. See [PAGES.md](PAGES.md) for deployment and limitations, [ROADMAP.md](ROADMAP.md) for milestones, [EVIDENCE.md](EVIDENCE.md) for standards and [AGENTS.md](AGENTS.md) for contribution rules. The expected public URL after Pages is enabled is https://svyable.github.io/h5n1/ (deployment not yet verified).

[Reusable platform architecture and temporal semantics](PLATFORM.md).

## Global Access — worldwide public usefulness
The new [Global Access page](docs/global.html) links all six WHO administrative regions, official WHO fact sheets in six languages, role-specific prevention/preparedness pathways and global One Health institutions. It is a text-first, printable, no-JavaScript public resource and has a reusable [directory JSON](docs/global-directory.json). Publisher pages and regional office listings were checked on 2026-11-30; this is not independent clinical validation, a comprehensive local ministry directory, or a guarantee of availability. WHO administrative regions are distinct from the globe's broad geographic reporting bins. No new outbreak incidence estimates or sensitive biological data were added. Next: native-language UI review with qualified translators, national-authority directory coverage, accessible browser testing and periodic link checks.

## v0.9 local authority access
Global Access now includes 11 direct official resources across nine countries/territories, with language and publisher labels, optional local-only search and category filters, printable static HTML and international directory fallbacks. Publisher pages were located via web search on 2026-12-01; independent review and actual link uptime remain unverified. This is a starter directory, not comprehensive national coverage. No outbreak data, location permissions or patient information are collected. Next expand by underrepresented region and validate translations and browser accessibility.
