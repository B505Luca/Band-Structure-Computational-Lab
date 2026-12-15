# Solid State Explorer — AFLOW LIB1

A first deployable prototype of a browser-based explorer for unary (elemental) materials in AFLOW LIB1.

## What is implemented

- Interactive periodic table with availability highlighting derived from AFLOW LIB1 unary records.
- Element search.
- Per-element list of AFLOW LIB1 structures.
- Material detail view with band gap, gap character, space group and atom count.
- Crystal metadata panel and raw AFLOW record view.
- Band-structure panel that attempts to load `data.bands.json`; it deliberately does not fabricate a dispersion curve when data is missing or its schema is unknown.
- Serverless API proxy (`api/aflow.js`) so the browser does not depend on direct cross-origin calls to AFLOW.

## Data source and query

The API uses AFLUX at `https://aflow.org/API/aflux/` and restricts searches to `catalog(lib1)` and `nspecies(1)`. LIB1 is AFLOW's unary prototype library. Search results request metadata including `auid`, `aurl`, `Egap`, `Egap_type`, space group, lattice descriptors and the band k-path.

AFLOW documentation: https://aflowlib.org/documentation/

## Run locally

Requires Node.js 18+ and Vercel CLI:

```bash
npm install -g vercel
vercel dev
```

Open the local URL printed by Vercel.

## Publish

1. Create a GitHub repository and upload the contents of this folder.
2. Import that repository at https://vercel.com/new.
3. Keep the project public-facing (no Vercel Deployment Protection) so the professor can open the URL without logging in.
4. Deploy. Vercel will provide a public HTTPS URL.

Alternatively, install the Vercel CLI and run `vercel` once to link the project, then `npm run deploy`.

## Important scientific note

The current band panel is intentionally conservative: it only plots data if the returned `data.bands.json` has a recognized numeric array structure. AFLOW's exact band-file schema must be verified against a real LIB1 record before claiming that the plotted bands are a complete band structure. The AFLOW record page and raw record remain accessible for provenance.

## Attribution

Data source: AFLOW / AFLOWLIB. For academic use, cite the AFLOW publications and the AFLUX API paper as required by the AFLOW documentation. AFLOW data are provided for scientific, academic and non-commercial purposes; review the provider's terms before other uses.
