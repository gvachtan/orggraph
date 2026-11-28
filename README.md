# OrgGraph — organisational knowledge graph (demo)

A single, self-contained HTML file (`orggraph.html`, no dependencies, works offline) that maps an organisation as a dated knowledge graph: people, departments, projects, tasks and external partners, with what they do for each other, budgets, task hand-offs and history.

All data in the demo is **synthetic** (fictional company "Aster Polyfilms S.A.").

## Use

Open `orggraph.html` in Chrome or Edge. Edits are saved in that browser; use **Data → Export JSON** to move or share them.

To load a real organisation: **Data → Import your organisation (Excel)** → download the template (empty, or pre-filled with the current data as an example), fill the People / Relations / Tasks sheets (Departments, Projects and External partners are optional), save as `.xlsx` and choose it. A preview lists what will be created and any problem rows before anything changes. The file is read in the browser only. The `.xlsx` reader/writer is built in (no libraries) and accepts files saved by Excel.

Main features: 2D/3D graph, org chart, Excel-like tables (CSV/Excel import/export), task-flow board, infographics and network analysis, "simulate absence" what-if, time travel and change comparison, Greek/English interface, guided tour, and GraphRAG-ready exports (entities/relationships CSV, JSONL text units, Neo4j Cypher, RDF Turtle) with a local retrieval demo.

## Structure

Everything lives in `orggraph.html`, in numbered sections inside the `<script>` block:

1. Schema (ontology) · 2. Synthetic seed data · 2b. Language (`_t()`, Greek dictionaries, Greek demo data) · 2c. Guided tour · 3. Core (time-travel queries, mutations, event log) · 4. Analytics · 5. Graph renderer (canvas, force layout, 3D) · 6–13. UI views, GraphRAG, org chart, infographics, what-if, modals, boot.

A developer API is exposed on `window.OrgKG` (see the GraphRAG tab).

## Tools

`node tools/check-i18n.js orggraph.html` — lists UI or demo-data strings that have no Greek translation (both counts should be 0).
