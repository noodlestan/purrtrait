# Plan: Code-Renderer Constant Declarations

**ID:** `code-renderer-constant-declarations`

**Status:** `READY`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Teach the TypeScript layout behind `CodeBlock.astro` to serialize `constant` declarations as signature-only code, and verify and fix interface declaration serialization end-to-end.

**Description:** Refined 2027-01-01 from the 2026-12-31 draft skeleton (Art MD three-layer docs audit, corrections 1 and 4). Although the draft named `@purrtrait/code-renderer`, the declaration-kind dispatch lives in `@purrtrait/lang-ts` (`$LANG_TS/src/layout/private/layoutDeclaration.ts`); `@purrtrait/code-renderer` is the generic layout, formatting, and language-registry engine with no declaration knowledge and is not changed. `@purrtrait/lang-ts` gains a `constant` layout (`const NAME: Type`), fixes the interface spacing gap and the generic-constraint context gap found while verifying interfaces, and pins `@purrception/lang-ts@0.2.0`. `@purrtrait/astro-components` bumps its `@purrtrait/lang-ts` pin, extends `serializeDeclaration` tests with `constant` and interface fixtures, and releases `0.0.2`; `@purrtrait/lang-ts` releases `0.0.13`. Publishing pauses for the user before the noodlestan-web plan executes. Tracked by `milestone-art-md-hello-word` Phase 4. Cross-repo programme registered in `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, "Programme — Extraction Corrections").

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through iterations and commits with detailed instructions.

---

## Path Variables

This section lists the path variables used throughout the Plan file and its downstream work items. All file references in the Plan and downstream work items MUST use these variables — never bare filesystem paths.

| Variable                    | Resolved Path                       | Purpose                                                                       |
| --------------------------- | ----------------------------------- | ----------------------------------------------------------------------------- |
| `$WORKSPACE`                | Current working directory           | Workspace root directory.                                                     |
| `$PURRTRAIT`                | `$WORKSPACE/checkouts/purrtrait`    | Purrtrait monorepo checkout where execution takes place.                      |
| `$LANG_TS`                  | `$PURRTRAIT/libs/lang-ts`           | `@purrtrait/lang-ts` — declaration-kind dispatch and TypeScript layout.       |
| `$ASTRO_COMPONENTS`         | `$PURRTRAIT/libs/astro-components`  | `@purrtrait/astro-components` — `CodeBlock.astro` and `serializeDeclaration`. |
| `$CODE_RENDERER`            | `$PURRTRAIT/libs/code-renderer`     | `@purrtrait/code-renderer` — generic layout engine (unchanged).               |
| `$PURRCEPTION`              | `$WORKSPACE/checkouts/purrception`  | Purrception monorepo checkout — source of `@purrception/lang-ts@0.2.0`.       |
| `$ARTIFICIALS`              | `$WORKSPACE/checkouts/artificials`  | Artificials planning repository.                                              |
| `$ARTIFICIALS_WEB_PLANNING` | `$ARTIFICIALS/plan/artificials-web` | Audit and milestone home.                                                     |
| `$ART_MD_PLANNING`          | `$ARTIFICIALS/plan/md`              | Cross-repo programme tracker and sibling plans.                               |
| `$DOMAINS`                  | `$WORKSPACE/.agents/domains`        | Agent domains (plans, work, commits, operations, ...).                        |

## Summary

`CodeBlock.astro` serializes declarations through `serializeDeclaration` → `@purrtrait/code-renderer` → `@purrtrait/lang-ts` `tsCodeLayout` → `layoutDeclaration`, which switches on `declaration.kind`. The new `constant` kind (node `{ type } & JsDocData`, initializer deliberately unmodelled) needs a `constant` case producing signature-only code (`const BLOCK_TYPES: Set<string>`). Interfaces already have a kind and node shape, but fixture verification shows two gaps: no space before `{` when `heritage` is absent (`interface Person{ ... }`) and own generic parameters being treated as linkable inside generic constraints because `layoutGenerics` receives the outer context. Both are fixed in `@purrtrait/lang-ts`, proven by exact-output tests in `@purrtrait/astro-components`, and released as `@purrtrait/lang-ts@0.0.13` and `@purrtrait/astro-components@0.0.2`.

## Context

This section describes the upstream sources, guides, knowledge, required skills, and mandatory reading that define and support the Plan.

### Upstream Work

| Kind        | Path                                                                                                                              | Role                                                                                                                                     |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Parking Lot | `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, "Programme — Extraction Corrections")                                       | Cross-repo tracker, dependency order, and assignment.                                                                                    |
| Audit       | `$ARTIFICIALS_WEB_PLANNING/_backlog/1-done/plan-non-module-entities/non-module-entities__audit-art-md-docs.md` (corrections 1, 4) | Diagnosed interface JSDoc/render gaps and missing constants with evidence.                                                               |
| Milestone   | `$ARTIFICIALS_WEB_PLANNING/_roadmap/3-now/milestone-art-md-hello-word/milestone.md` Phase 4                                       | Tracks this plan (no local purrtrait milestone exists, per user).                                                                        |
| Plan        | `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections/plan.md`                                                                | Predecessor: `constant` kind, `ConstantTypeNode`, `ConstantDeclaration`, `isConstantDeclaration`; releases `@purrception/lang-ts@0.2.0`. |
| Plan        | `$ART_MD_PLANNING/_backlog/4-next/plan-purrfiles-extraction-corrections/plan.md`                                                  | Extraction consumer of the `constant` kind.                                                                                              |
| Plan        | `$WORKSPACE/checkouts/noodlestan-web/_backlog/3-now/plan-astro-docs-constants-section/plan.md`                                    | Sibling consumer: astro-docs `ConstantsSection` uses `CodeBlock.astro` through `@purrtrait/astro-components@0.0.2`.                      |

### Required Skills

- `write-plan` — Refines the plan and produces implementation instructions.
- `render-template` — Renders plan and instruction artefacts.

### Domains

| Domain / Path                                 | Description                                                                  |
| --------------------------------------------- | ---------------------------------------------------------------------------- |
| Domain: Plans `$DOMAINS/plans/index.md`       | Planning lifecycle for contextualising, drafting, refining, and integrating. |
| Domain: Commits `$DOMAINS/commits/index.md`   | Commit blueprints, policies, and statuses.                                   |
| Domain: Packages `$DOMAINS/packages/index.md` | Publishable libraries and CLIs and their deployment records.                 |

### Knowledge

::READ `$WORKSPACE/_guide.md` (Guide) — Defines workspace operations and commit conventions. Relevant for Setting Up, Verifying Completion.
::READ `$PURRTRAIT/_guide.md` (Guide) — Defines Purrtrait setup, conventions, and verification. Relevant for all iterations.
::READ `$PURRTRAIT/node_modules/@noodlestan/conventions-typescript/art/index.md` (Conventions) — TypeScript conventions (All Caps Constants, No Interface, Verb Function Names). Relevant for Implementing and Verifying Step.
::READ `$PURRTRAIT/node_modules/@noodlestan/conventions-unit-tests/art/index.md` (Conventions) — Unit test conventions (fixtures, prefixes, block spacing). Relevant for Implementing and Verifying Step.
::READ `$WORKSPACE/knowledge/conventions/writing-commit-message.art` (Conventions) — Commit message format. Relevant for the commit steps.
::READ `$LANG_TS/src/layout/private/layoutDeclaration.ts` (Source) — The declaration-kind switch; entry point for the `constant` case.
::READ `$LANG_TS/src/layout/private/declarations/layoutFunctionDeclaration.ts` (Source) — The non-function branch laying out `const name: Type`, the pattern the constant layout mirrors.
::READ `$LANG_TS/src/layout/private/declarations/layoutInterfaceDeclaration.ts` (Source) — The interface layout with the spacing and generic-context gaps.
::READ `$LANG_TS/src/layout/private/declarations/layoutTypeDeclaration.ts` (Source) — The type alias layout with the same generic-context gap.
::READ `$LANG_TS/src/layout/private/generics/layoutGenerics.ts` (Source) — Generic list layout consuming the layout context.
::READ `$LANG_TS/src/layout/private/layoutCode.ts` (Source) — Dispatch between expressions and declarations (`'at' in code`).
::READ `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.test.ts` (Source) — The only existing test suite in the render path; fixtures are added here.
::READ `$ASTRO_COMPONENTS/src/components/CodeBlock.astro` (Source) — Consumer of `serializeDeclaration`, used by astro-docs.
::READ `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections/plan.md` (Plan) — The `constant` model contract this plan consumes.

## Scope

This section describes the working scope coordinated by the Plan.

Add `constant` declaration layout in `@purrtrait/lang-ts`, verify and fix interface declaration layout, and release the two packages that make constant declarations render through `CodeBlock.astro`. `@purrtrait/code-renderer` is not changed.

### (Scope) Package: Lang TS

**Record:** `$LANG_TS/_records/package.art`

**Role:** Owns the declaration-kind dispatch and TypeScript layout for all declarations; hosts the new `constant` layout and the interface/type layout fixes.

**Partial:**

- `owner` — Project: Purrtrait
- `path` — `$LANG_TS/`
- `canonicalName` — `@purrtrait/lang-ts`

**Changes:**

- Pin `@purrception/lang-ts` from `0.1.1` to `0.2.0` to consume `ConstantDeclaration` / `ConstantTypeNode`.
- Add `layoutConstantDeclaration` producing signature-only `const <Name>: <Type>` from `declaration.name` and `declaration.node.type`, mirroring the `const name: Type` branch of `layoutFunctionDeclaration` (no `declare`, no `export`, no trailing semicolon).
- Dispatch `case 'constant'` in `layoutDeclaration` and export the new module from the declarations barrel.
- Fix `layoutInterfaceDeclaration`: emit a space before `{` regardless of `node.heritage`, and pass `genericCtx` to `layoutGenerics` so the declaration's own generic parameters are not treated as linkable references in constraints and defaults.
- Apply the same `genericCtx` fix to `layoutTypeDeclaration` for parity.
- Release `@purrtrait/lang-ts@0.0.13` with a CHANGELOG entry and corrected package record dependency pins.

**Dependencies:**

- Plan: Extraction Corrections (Purrception) — `@purrception/lang-ts@0.2.0` published and resolvable.

### (Scope) Package: Astro Components

**Record:** `$ASTRO_COMPONENTS/_records/package.art`

**Role:** Owns `CodeBlock.astro` and the framework-free `serializeDeclaration` helper through which consumers render declarations; hosts the fixture-driven tests and publishes the version consumed by `@noodlestan/astro-docs`.

**Partial:**

- `owner` — Project: Purrtrait
- `path` — `$ASTRO_COMPONENTS/`
- `canonicalName` — `@purrtrait/astro-components`

**Changes:**

- DevDependency `@purrception/lang-ts` from `0.1.1` to `0.2.0`; dependency `@purrtrait/lang-ts` from `0.0.12` to `0.0.13`.
- Extend `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.test.ts` with `constant` fixture(s), interface fixtures (no heritage, generics, heritage, multiple heritage, optional members), and linker-symbol assertions for generic constraints and heritage.
- Release `@purrtrait/astro-components@0.0.2` with a CHANGELOG entry and aligned package record pins.

**Dependencies:**

- Package: Lang TS — constant layout and interface fixes are consumed through `CodeBlock.astro` and `serializeDeclaration`.

## Execution Context

Execution occurs from `$WORKSPACE/`; all work is performed in the Purrtrait checkout `$PURRTRAIT` on branch `main`, under `$LANG_TS/` and `$ASTRO_COMPONENTS/`. `@purrception/lang-ts@0.2.0` is an exact registry pin in both manifests, so execution is blocked until the purrception plan's publish pause clears. Both purrtrait packages are published to npm; `@purrtrait/lang-ts` is currently `0.0.12` and `@purrtrait/astro-components` is currently `0.0.1`. Publishing the prepared `0.0.13` / `0.0.2` packages is a user stop point before the noodlestan-web plan executes.

---

## Items:

| Iteration / Instructions                                                                             | Status |
| ---------------------------------------------------------------------------------------------------- | ------ |
| Iteration: Serialize Constant Declarations `./instructions/serialize-constant-declarations.md`       | `DONE` |
| Iteration: Verify and Fix Interface Serialization `./instructions/verify-interface-serialization.md` | `DONE` |
| Iteration: Release Purrtrait Packages `./instructions/release-purrtrait-packages.md`                 | `DONE` |

### Iteration: Serialize Constant Declarations

**Id:** `serialize-constant-declarations`

**Status:** `READY`

**Purpose:** `@purrtrait/lang-ts` produces signature-only TypeScript for `constant` declarations, and `@purrtrait/astro-components` proves it through `serializeDeclaration`.

**Description:** Bump the `@purrception/lang-ts` pin to `0.2.0`, add `layoutConstantDeclaration` and the `constant` case in `layoutDeclaration`, export the new module, and add a `BLOCK_TYPES: Set<string>` fixture test asserting the exact serialized code. No version bumps (the release iteration owns versions).

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/serialize-constant-declarations.md`

**Changes:**

- `$LANG_TS/package.json`: `@purrception/lang-ts` `0.1.1` → `0.2.0`.
- `$ASTRO_COMPONENTS/package.json`: devDependency `@purrception/lang-ts` `0.1.1` → `0.2.0`.
- Create `$LANG_TS/src/layout/private/declarations/layoutConstantDeclaration.ts` rendering `const <name>: <type>` from `declaration.name` and `declaration.node.type`.
- Update `$LANG_TS/src/layout/private/layoutDeclaration.ts`: import `ConstantDeclaration` and `layoutConstantDeclaration`; add `case 'constant'`.
- Update `$LANG_TS/src/layout/private/declarations/index.ts`: export `layoutConstantDeclaration`.
- Update `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.test.ts`: add a `constant` fixture and exact-output test.
- Run `npm install` at `$PURRTRAIT/` to sync `$PURRTRAIT/package-lock.json`.

**Dependencies:**

- Plan: Extraction Corrections (Purrception) — `@purrception/lang-ts@0.2.0` published.

#### Commits:

| ID                                | Repository / Checkout / Branch    | Policy   | Hash      | Status      |
| --------------------------------- | --------------------------------- | -------- | --------- | ----------- |
| `serialize-constant-declarations` | Purrtrait / `$PURRTRAIT` / `main` | `NOPUSH` | `0fd0b0a` | `COMMITTED` |

##### Commit: `serialize-constant-declarations`

**Repository:** Purrtrait

**Message:**

```text
build(lang-ts): Serialize constant declarations.

- Add layoutConstantDeclaration and dispatch the constant kind.
- Cover BLOCK_TYPES serialization through serializeDeclaration.
```

### Iteration: Verify and Fix Interface Serialization

**Id:** `verify-interface-serialization`

**Status:** `READY`

**Purpose:** Interface declarations serialize correctly through `serializeDeclaration`, proven by fixtures, with the discovered spacing and generic-param context gaps fixed.

**Description:** Add interface and generic-constraint fixtures to `serializeDeclaration.test.ts`, capture the failing pre-fix output (`interface Person{ ... }` and own generic `T` linked), then fix `layoutInterfaceDeclaration` (unconditional space before `{`, `genericCtx` passed to `layoutGenerics`) and `layoutTypeDeclaration` (`genericCtx` passed to `layoutGenerics`). Assert exact output and linker symbols. No version bumps.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/verify-interface-serialization.md`

**Changes:**

- Update `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.test.ts`: add interface fixtures (plain with optional member, generics with own-param constraint, single and multiple heritage) and generic type-alias fixture; add linker-symbol assertions for heritage and own generic parameters.
- Update `$LANG_TS/src/layout/private/declarations/layoutInterfaceDeclaration.ts`: always emit `spaceToken()` before `symbolToken('{')`; pass `genericCtx` to `layoutGenerics`.
- Update `$LANG_TS/src/layout/private/declarations/layoutTypeDeclaration.ts`: pass `genericCtx` to `layoutGenerics`.

**Dependencies:**

- Iteration `serialize-constant-declarations`.

#### Commits:

| ID                               | Repository / Checkout / Branch    | Policy   | Hash      | Status      |
| -------------------------------- | --------------------------------- | -------- | --------- | ----------- |
| `verify-interface-serialization` | Purrtrait / `$PURRTRAIT` / `main` | `NOPUSH` | `c2eb4c1` | `COMMITTED` |

##### Commit: `verify-interface-serialization`

**Repository:** Purrtrait

**Message:**

```text
fix(lang-ts): Fix interface serialization spacing and generic context.

- Emit a space before the interface body regardless of heritage.
- Pass the generic context to generic constraints in interfaces and type aliases.
```

### Iteration: Release Purrtrait Packages

**Id:** `release-purrtrait-packages`

**Status:** `READY`

**Purpose:** Release `@purrtrait/lang-ts@0.0.13` and `@purrtrait/astro-components@0.0.2` so noodlestan-web can consume constant serialization via `CodeBlock.astro`.

**Description:** Bump versions, align the `@purrtrait/lang-ts` pin in `astro-components`, update CHANGELOGs and package records, refresh the lockfile, create both release commits, and stop at the publish pause. Do not publish: the user runs `npm publish` for both packages before the noodlestan-web plan executes.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/release-purrtrait-packages.md`

**Changes:**

- `$LANG_TS/package.json`: version `0.0.12` → `0.0.13`; `$LANG_TS/CHANGELOG.md`: add `## 0.0.13`.
- `$LANG_TS/_records/package.art`: correct the stale `@purrception/lang-ts @ 0.0.12` dependency entry to `@purrception/lang-ts @ 0.2.0`.
- `$ASTRO_COMPONENTS/package.json`: version `0.0.1` → `0.0.2`; dependency `@purrtrait/lang-ts` `0.0.12` → `0.0.13`; `$ASTRO_COMPONENTS/CHANGELOG.md`: add `## 0.0.2`.
- `$ASTRO_COMPONENTS/_records/package.art`: align dependency pins (`@purrtrait/lang-ts` `0.0.11` → `0.0.13`, `@purrception/lang-ts` `0.1.1` → `0.2.0`).
- Run `npm install` at `$PURRTRAIT/` and commit the updated `$PURRTRAIT/package-lock.json`.

**Dependencies:**

- Iteration `serialize-constant-declarations`.
- Iteration `verify-interface-serialization`.

#### Commits:

| ID                         | Repository / Checkout / Branch    | Policy   | Hash      | Status      |
| -------------------------- | --------------------------------- | -------- | --------- | ----------- |
| `release-lang-ts`          | Purrtrait / `$PURRTRAIT` / `main` | `NOPUSH` | `eed74f4` | `COMMITTED` |
| `release-astro-components` | Purrtrait / `$PURRTRAIT` / `main` | `NOPUSH` | `a0926ee` | `COMMITTED` |

##### Commit: `release-lang-ts`

**Repository:** Purrtrait

**Message:**

```text
release(lang-ts): 0.0.13.

- Add constant declaration layout.
- Fix interface serialization spacing and generic context.
- Pin @purrception/lang-ts@0.2.0.
```

##### Commit: `release-astro-components`

**Repository:** Purrtrait

**Message:**

```text
release(astro-components): 0.0.2.

- Pin @purrtrait/lang-ts@0.0.13.
```

## Work

### Next

Delegate Iteration: Serialize Constant Declarations (`serialize-constant-declarations`) once `@purrception/lang-ts@0.2.0` is published. After both release commits, pause for the user to publish `@purrtrait/lang-ts@0.0.13` and `@purrtrait/astro-components@0.0.2`; the noodlestan-web plan (`@noodlestan/astro-docs`) then pins `@purrtrait/astro-components@0.0.2`.

### Blockers

- `@purrception/lang-ts@0.2.0` must be published (purrception plan publish pause) before execution; both packages pin it exactly as a registry dependency.

---

## Operating Instructions

### Setting Up

**Purpose:** Prepare the execution environment.

**Instructions:** (From `$WORKSPACE/_guide.md` and `$PURRTRAIT/_guide.md`)

Run from the `$WORKSPACE` root:

```bash
npm ci # to install workspace dependencies.
```

Run from the `$PURRTRAIT` root:

```bash
npm ci # to install dependencies.
```

### Writing Commit Message

**Purpose:** Write standardized message according to context conventions.

**Instructions:** (From `$WORKSPACE/_guide.md`)

1. Read commit message conventions from `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
2. Write the commit message following the rules defined there.

### Verifying Step

**Purpose:** Confirms that a step is correct before continuing.

**Instructions:** (From `$PURRTRAIT/_guide.md`)

From each package directory (`$LANG_TS/` or `$ASTRO_COMPONENTS/`):

```bash
npm run lint:fix # to fix formatting issues automatically
npm run lint # to report other issues (prettier, eslint, tsc --noEmit)
npm run test:ci # to run the tests with coverage thresholds
npm run build # to produce a full build
npm run ci # to lint, build, and test with coverage
```

### Verifying Completion

**Purpose:** Confirms that the work item has been completed and satisfies its intended outcome.

**Instructions:** (From `$PURRTRAIT/_guide.md`)

Runs automatically on pre-commit hook (from `$PURRTRAIT/`):

```bash
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
```

---

## Coordination

### Not In Scope

- **`@purrtrait/code-renderer` source changes** — declaration-kind dispatch is in `@purrtrait/lang-ts` (`$LANG_TS/src/layout/private/layoutDeclaration.ts`); `$CODE_RENDERER` contains only the generic layout/format/registry engine and stays at `0.0.11`.
- **Extraction and declaration model changes** — owned by `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections/plan.md`; purrfiles wiring is owned by `$ART_MD_PLANNING/_backlog/4-next/plan-purrfiles-extraction-corrections/plan.md`.
- **`ConstantsSection.astro` and website rendering** — owned by `$WORKSPACE/checkouts/noodlestan-web/_backlog/3-now/plan-astro-docs-constants-section/plan.md`.
- **Publishing releases** — the release iteration prepares and commits `0.0.13` / `0.0.2`; the user publishes (`npm publish`), and the noodlestan-web plan must wait for publication.

### Evidence

- **Declaration-kind dispatch is in `@purrtrait/lang-ts`, not `@purrtrait/code-renderer`** — `$LANG_TS/src/layout/private/layoutDeclaration.ts` lines 23–34 switch on `declaration.kind` with cases `type`, `function`, `component`, and `interface`, then log `Invalid node:` and throw `Invalid node.`. `$CODE_RENDERER/src/private/computeLayout.ts` only resolves a registered `CodeRendererLanguage` by `lang` and calls `langHandler.layout(snippetContext, node)`; `$LANG_TS/src/layout/tsCodeLayout.ts` wires `tsCodeLayout` to `layoutCode`, which routes `'at' in code` objects to `layoutDeclaration` (`$LANG_TS/src/layout/private/layoutCode.ts`).
- **Current constant serialization throws** — probe run 2027-01-01 (esbuild + node against the source tree) serializing `{ kind: 'constant', name: 'BLOCK_TYPES', node: { type: { kind: 'ref', ref: 'Set<string>' } } }` logs `Invalid node:` and throws `Invalid node.` because the installed `@purrception/lang-ts@0.1.1` `DeclarationKind` is `'type' | 'interface' | 'function' | 'component'` and the switch has no `constant` case.
- **Existing layouts emit no `declare`, `export`, or trailing semicolon** — probe outputs: `type User = { id: string; }`, `function joinPath(left: string): string`, `const parse: Parser` (the non-function branch of `layoutFunctionDeclaration`), `const Badge: Component<{ label: string; }>`, and `interface Person<T, U extends T> extends Base, Other { ... }`. The `const name: Type` branch in `$LANG_TS/src/layout/private/declarations/layoutFunctionDeclaration.ts` lines 18–27 is the pattern the constant layout mirrors.
- **Interface spacing gap** — probe output for an interface with no `heritage` is `interface Person{ name: string; age?: number; }`. `$LANG_TS/src/layout/private/declarations/layoutInterfaceDeclaration.ts` emits the space before `{` only when `node.heritage` is truthy (`...(node.heritage ? [spaceToken()] : [])`), and the `extends` clause already supplies the preceding space when heritage exists. An empty `heritage: []` only gets the space by accident of array truthiness.
- **Generic constraint context gap** — probe with a linker returning `#${value}` serializes `interface Person<T, U extends T> extends Base { name: string; }` with symbols `[["T","#T"],["Base","#Base"]]`: `T` is linked although it is one of the declaration's own generic parameters. `layoutInterfaceDeclaration` and `layoutTypeDeclaration` compute `genericCtx` but pass the outer `context` to `layoutGenerics(context, node.generic)`, while `layoutGenerics` lays out constraints and defaults with that passed context (`$LANG_TS/src/layout/private/generics/layoutGenerics.ts`).

### Findings

- **Scope correction from the draft** — the plan name says "code-renderer", but the serialization switch is in `@purrtrait/lang-ts`; `@purrtrait/code-renderer` needs no change and no version bump.
- **Two interface serialization gaps, one shared** — the missing space before `{` is interface-specific; the outer-context bug is shared with `layoutTypeDeclaration`, so both are fixed for parity.
- **Empty interface and object blocks render `{  }`** — both `layoutInterfaceDeclaration` and `expObject` always emit a space token before and after `block(...)`, so empty members render two spaces. This is pre-existing shared behaviour and is not changed by this plan.
- **Stale package records** — `$LANG_TS/_records/package.art` records `@purrception/lang-ts @ 0.0.12` (wrong package name and version) and `$ASTRO_COMPONENTS/_records/package.art` records `@purrtrait/lang-ts @ 0.0.11`; the release iteration aligns them with the manifests.
- **`libs/lang-ts` has no tests** — `vitest` finds no `src/**/*.test.ts` files there; the only tests in the render path live in `$ASTRO_COMPONENTS/src/lib/`. Adding tests to `$LANG_TS` would engage its coverage thresholds over the whole layout tree, so fixtures stay in `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.test.ts`, which exercises `@purrtrait/lang-ts` through its public `tsCodeLayout` entry and mirrors `CodeBlock.astro`.

### Decisions

- **Constant layout emits `const <Name>: <Type>` (no `declare`, `export`, or `;`)** — every existing declaration layout is a bare declaration with no modifier, export keyword, or trailing punctuation; `layoutFunctionDeclaration`'s variable branch already produces `const parse: Parser`. The draft's `declare const BLOCK_TYPES: Set<string>;` was illustrative. Initializers are never invented.
- **Fix interface layout in `@purrtrait/lang-ts`** — the kind switch and every declaration layout belong there; `@purrtrait/code-renderer` remains generic.
- **Unconditional space before `{`** — decouples the space from `node.heritage` truthiness and fixes `interface Person{` while keeping `extends` spacing intact.
- **Pass `genericCtx` to `layoutGenerics` in both interface and type layouts** — own generic parameter names must not be linkable references in constraints/defaults, and both declaration kinds had the same bug.
- **Fixture-driven proof in `@purrtrait/astro-components`** — tests assert exact serialized strings and linker symbols through `serializeDeclaration` (the exact path `CodeBlock.astro` uses), rather than testing private layout functions.
- **Release versions `@purrtrait/lang-ts@0.0.13` and `@purrtrait/astro-components@0.0.2`** — 0.x patch bumps matching the repository's release history (`lang-ts` `0.0.12`, `astro-components` `0.0.1`).

### Knowledge to Update

- `$LANG_TS/CHANGELOG.md` and `$ASTRO_COMPONENTS/CHANGELOG.md` — `0.0.13` / `0.0.2` entries (done by the release iteration).

### Follow Ups

- **Empty block double space (`{  }`)** — shared by `layoutInterfaceDeclaration` and `expObject`; normalise when the formatting conventions are revisited.
- **`@purrtrait/jsdoc-renderer` `@purrception/lang-ts` devDependency** — still `0.1.1`; bump when the package next changes.
- **Token links in consumer code** — `CodeBlock.astro` serializes with `linker: () => undefined`; in-code symbol links remain a separate follow-up in noodlestan-web/artificials-web.

### Feedback

- None.
