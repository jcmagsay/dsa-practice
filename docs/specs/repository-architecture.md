# Repository architecture

## Goals

Keep the active interview curriculum easy to browse while retaining the larger
upstream catalog for later review. A single problem must load independently; the
runner must not eagerly execute every exercise.

## Layout

```text
.
├── AGENTS.md
├── DsaSolution.ts
├── index.ts
├── solutions/
│   ├── catalog.ts
│   └── {easy,medium,hard}/<id>-<slug>/
│       ├── README.md
│       ├── solution.ts
│       ├── tests.test.ts
│       └── performance.test.ts  # optional reviewed performance contract
├── no-tests/
│   └── {easy,medium,hard}/<id>-<slug>/
│       ├── README.md
│       ├── solution.ts
│       └── tests.test.ts
├── structures/
└── scripts/
```

`solutions/` contains only fully reviewed problems. `no-tests/` contains every
incomplete scaffold, including interview-track problems awaiting review. Location
is a status guarantee, not a popularity label.

Do not move a directory manually. After completing its types, constraints, both
test suites, and README coverage summary, run `bun promote <id-or-slug>`. Use
`bun run sync:locations` to repair mismatches between location and catalog status.

## Runtime flow

1. `solutions/catalog.ts` identifies a problem and its implementation path.
2. `index.ts` resolves an ID, slug, or exact title.
3. The runner lazily imports that problem's `tests.test.ts`.
4. The test module imports `solve`, registers metadata and cases, and runs only the
   selected suites.

The complete catalog must not be eagerly imported for a one-problem check.

## Generated content

The upstream importer, Markdown generator, normalizer, and signature expander are
repeatable transformations. When layout or templates change, update those scripts
with generated output so a future refresh does not undo the design.

## Invariants

- Every catalog entry has one directory, one `README.md`, one `solution.ts`, and
  one `tests.test.ts`.
- Every `solution.ts` exports `solve` and its argument/result types.
- Every `tests.test.ts` registers one matching problem ID.
- A `performance.test.ts`, when present, declares a matching problem ID,
  expected complexity, constraint-scale input generation, correctness
  validation, and a hard timeout. Performance coverage is tracked separately.
- Catalog paths point to `solution.ts`; runtime derives `tests.test.ts` from it.
- Difficulty directories match catalog metadata.
- Directories under `solutions/` have `reviewedTests: true`; directories under
  `no-tests/` have `reviewedTests: false`.
