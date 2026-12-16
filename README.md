# ARCHITECTURE LAB
**HVAC for Architects** — Constantin Cilibiu, UTCN, Architecture IV.

Bilingual (RO/EN) educational website. Static HTML/CSS/JavaScript, no installation or back end. Conceptual sizing only, not detailed engineering design.

## Publicare / deployment
1. Autentificare pe GitHub cu contul `CilibiuC`.
2. New repository: `architecture-lab`, Public. Nu modificați repository-ul `thermal-lab`.
3. Extrageți arhiva GitHub și încărcați **conținutul** ei la rădăcina repository-ului (index.html, style.css, lang.js, README.md, .nojekyll, folder aplicatii). Commit în main.
4. Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
5. Verificați adresa https://cilibiuc.github.io/architecture-lab/ și resursa https://cilibiuc.github.io/architecture-lab/aplicatii/02-01-ventilation.html . Codul QR din atlas indică această adresă propusă; nu este publicată din acest mediu.

## Resources
- `aplicatii/02-01-ventilation.html`: centralised vs floor-based ventilation, theoretical duct sizes, decision export, RO/EN.
- `aplicatii/proiect-integrat.html`: previous v1.0 lab, preserved; room airflow, duct sizing, ceiling clearance, quick thermal estimates, equipment schedules, submission.
- The current quick cooling estimate is NOT the full original Annex 1 A1.3 method. Detailed cooling, equipment catalogue and renewable energy resources are planned separately.

Keep filenames stable for QR links. New modules will be added to `aplicatii/`. Do not upload unpublished source documents or copyrighted catalogue scans without checking permission. Students' project data stays in their browser or downloaded files; there is no student-data server.

## Rev.03
Modul 02.02: `aplicatii/02-02-airflow.html`; exportă JSON compatibil cu proiectul integrat, CSV și imprimare. Codurile QR utilizează adresa stabilă propusă; funcționează online după publicarea repository-ului.

## Rev.04 / Stage 03
02.03 Duct Network Calculator: `aplicatii/02-03-ducts.html` + `aplicatii/duct-network.js`. Import the JSON exported by 02.02. Upload all repository files, preserving directories. Network JSON is dedicated to 02.03; it does not yet synchronise with Integrated Project v1.0.

## Rev.05 / Stage 04
02.04 Ceiling Space Simulator: `aplicatii/02-04-ceiling.html` + `aplicatii/ceiling.js`. Import the CSV exported by 02.03 and choose two segments, or enter dimensions manually. Compares parallel/stacked ducts; checks vertical and horizontal clearance, exports CSV and full-section SVG. Geometric checks only. The QR URL is stable, pending actual deployment.

## Rev.06 / Etapa 05
02.05 AHU Selector: import HVAC_project.json din 02.02, 13 modele Daikin/ATREA din cataloage oficiale; filtrare orientativă după debit și amplasare, gabarite cu rezerve ajustabile, recuperare sensibilă idealizată, CSV/JSON/SVG. Catalogul JS/JSON poate fi extins; nu reprezintă selecție la punctul de funcționare. QR: https://cilibiuc.github.io/architecture-lab/aplicatii/02-05-ahu.html

## Rev.07 / Stage 06
03.01 Heating Load Calculator: two editable rectangular single-zone scenarios, balanced 02.02 airflow import, dedicated JSON roundtrip, CSV/SVG, RO/EN. Conceptual steady-state comparison only; not EN 12831 sizing. Stable URL: https://cilibiuc.github.io/architecture-lab/aplicatii/03-01-heating-load.html

## Rev.08 / Stage 07
03.02 Heat Source Comparator: `aplicatii/03-02-heat-source.html`. Import 03.01 JSON with recalculation; gas boiler, air-to-water HP, district heat and parallel hybrid; instantaneous capacity/energy-carrier comparison and conceptual site constraints; CSV/JSON/SVG. Hypothetical inputs only.

## Rev.09 / 03.03
- `aplicatii/03-03-emitters.html` – Heating System Explorer, RO/EN, import 3.1, comparison, source limit, CSV/JSON/SVG. Hypothetical performance data; update non-radiator outputs at changed temperatures.

## Rev.10 / Stage 09
- `aplicatii/03-04-dhw.html` + `dhw.js`: bilingual DHW peak energy balance, indicative storage, instantaneous output, plant envelope, CSV/JSON/SVG.
- Shared Architecture editorial CSS; integrated project keeps its original layout and receives a matching stylesheet. Functional diagram colors remain distinct. All earlier resource paths retained.
- Deploy ZIP contents at repository root; GitHub Pages from main / root, base URL proposed `https://cilibiuc.github.io/architecture-lab/`. Deployment not verified. Local QA: see cumulative archive.

## Rev.11 / Stage 10
- `aplicatii/04-01-solar-shading.html` + `solar-shading.js`: bilingual comparison of simultaneous glazing solar gains by orientation; adjustable geometry, glazing fraction, g, F and constant interval; dedicated JSON roundtrip, CSV/SVG exports. Not a solar geometry model or total cooling-load calculation. No external dependencies.
- 10 dedicated modules, legacy integrated project retained, common editorial CSS unchanged. QR target: https://cilibiuc.github.io/architecture-lab/aplicatii/04-01-solar-shading.html (deployment not verified).

## Rev.12 / Stage 11
- `aplicatii/04-02-cooling-load.html`, `cooling-coefficients.js`, `cooling-load.js`: bilingual 11-item A1.3 worksheet, 32/35/38°C, wall height correction, explicit lighting/equipment, occupant sensible/latent, JSON roundtrip, CSV/SVG. RO table governs. Preliminary method, not final sizing.
- 11 dedicated modules, legacy integrated project retained, common CSS unchanged. QR target: https://cilibiuc.github.io/architecture-lab/aplicatii/04-02-cooling-load.html (deployment not verified).

## Rev.13 / Stage 12
- `aplicatii/04-03-cooling-system.html` and `cooling-system.js`: bilingual conceptual comparison of split, multi-split, VRF and chiller + FCU; upper-bound capacity screening, individual equipment footprint, coordination self-check, real 04.02 A1.3 JSON import and own JSON roundtrip, CSV/SVG exports. No commercial equipment selection or automatic ranking.
- 12 dedicated modules, legacy integrated project retained, common CSS unchanged. QR target: https://cilibiuc.github.io/architecture-lab/aplicatii/04-03-cooling-system.html (deployment not verified).

## Rev.15 / Stage 13
- `aplicatii/05-01-heat-pump.html` + `heat-pump.js`: bilingual operating-point capacity/COP, 3.1 JSON import, electrical cap, ideal electric backup, checks, JSON/CSV/SVG, hypothetical values only. 13 dedicated modules; common CSS unchanged. QR target: https://cilibiuc.github.io/architecture-lab/aplicatii/05-01-heat-pump.html (deployment not verified).

## Rev.16 / Stage 14
- `aplicatii/05-02-geothermal.html`: closed-loop ground-source conceptual screening, 5.1 import, JSON/CSV/SVG exports. 14 dedicated modules.

## Rev.17 / Stage 15
- `aplicatii/05-03-solar-dhw.html` + `solar-dhw.js`, `solar-dhw-ui.js`: monthly solar thermal balance, occupied-day calendar, 3.4 JSON import with recalculation, own JSON roundtrip, CSV/SVG, gross collector/roof area and storage allowances. Irradiation is user-entered for the declared plane; no climate API, no hourly storage simulation. 15 dedicated modules; common CSS and legacy project retained. QR target: https://cilibiuc.github.io/architecture-lab/aplicatii/05-03-solar-dhw.html (deployment not verified).

### Rev.18 / Stage 16 — 05.04 PV Roof Planner
Bilingual monthly simplified PV model. Imports 5.3 JSON (recalculates shared roof allowance), exports own JSON/CSV/SVG. Hypothetical irradiation, consumption, power, packing and coincidence; no hourly simulation or battery modelling. All areas must refer to the same roof plane. Deploy the contents at the existing GitHub Pages root.

## Rev.19 / Stage 17
05.05 Energy Concept Comparator: common monthly useful loads, actual imports 5.1–5.4, recalculated solar DHW and PV balance, JSON/CSV/SVG. Hypothetical inputs; no compliance assessment.

## Rev.21 / Stage 18 — 06.01 Plant Room Planner
Open `aplicatii/06-01-plant-room.html`. Editable plant-room geometry, equipment inventory, plan and front projection, screening of reserve overlaps, boundaries, aisle/approach, height and door opening. JSON full project; semicolon CSV inventory only; SVG plan/section. Import existing integrated project JSON, integrated duct CSV (context), 2.5 AHU JSON and 3.4 DHW JSON. Imported equipment is unplaced. Recheck orientation, support height, mass basis and source. No 3D delivery simulation or code compliance. Existing module addresses and CSS retained. QR URL is proposed until GitHub Pages is published.

## Rev.22 / Stage 19 — 06.02 Clash & Shaft Simulator
Open `aplicatii/06-02-clash.html`. Axis-aligned 3D rectangular route envelopes, separate 2D shaft layout, hard clashes and user-defined geometric clearances, XY/XZ projections, JSON reload, issue CSV and SVG. Integrated JSON and 6.1 JSON provide context; integrated duct CSV supplies insulated outside sizes without coordinates. Imported items can be explicitly added to shaft at local origin then positioned. The model is not BIM, a connection check, or regulatory compliance. Existing modules unchanged.

## Rev.23 / Stage 20 — 06.03 Equipment Access Explorer
Open `aplicatii/06-03-equipment-access.html`. Upright transport envelope, clear door/corridor/headroom margins, centred 90-degree rotation inside a clear square, threshold review. Import actual 6.1 JSON (inventory and door), 6.2 JSON (context only), own JSON; export JSON/CSV/SVG. No arbitrary path search or lifting/structural verification. Existing CSS and module addresses retained. QR target not deployed by this package.

## Rev.25 / Stage 21
7.1 Integrated Design Studio extends `aplicatii/proiect-integrat.html` without changing the existing legacy JSON/CSV workflow. New studio JSON has schema `architecture-lab-studio-v1`; evidence imported separately for A/B, shared room schedule.

## Rev.26 / Stage 22 — 07.02 Project Checklist
Open `aplicatii/07-02-checklist.html`. Original submission requirements and scales (2026 Guide §1.2–1.3), split into ten manual review rows with evidence references. Separate supporting checks and optional weighted self-assessment (30/25/30/15). Import studio-v1 exported result snapshot A/B without recomputation or automatic grading; import own checklist-v1 JSON to restore. JSON/CSV export and browser print command. Existing legacy checklist retained and linked. No new compulsory deliverables; no grade or compliance certification.


## Rev.29 / Stage 24
01.02 Indoor Comfort Lab — bilingual A/B teaching approximation, contextual CO₂, JSON/CSV. `aplicatii/01-02-comfort.html`. No PMV/PPD or compliance determination.

## Rev.30 / Stage 25
Passive Design Lab (01.03): geometric A/B comparison, seasonal passive strategies, JSON/CSV concept sheet. No energy or comfort calculation.

## Rev.33 / Publication package
Editorial labels cleaned; application paths and functionality preserved. Public deployment still requires verification.
