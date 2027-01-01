# Instructions: `serialize-constant-declarations`

**Plan:** `code-renderer-constant-declarations`

**Iteration Id:** `serialize-constant-declarations`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/serialize-constant-declarations__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `serialize-constant-declarations`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

This section lists the path variables used in this instruction file. All file references in this instructions file MUST use these variables — never bare filesystem paths.

| Variable            | Resolved Path                                                         | Purpose                                                        |
| ------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| `$WORKSPACE`        | Current working directory                                             | Workspace root directory.                                      |
| `$PURRTRAIT`        | `$WORKSPACE/checkouts/purrtrait`                                      | Purrtrait monorepo checkout.                                   |
| `$LANG_TS`          | `$PURRTRAIT/libs/lang-ts`                                             | `@purrtrait/lang-ts` — declaration layout being extended.      |
| `$ASTRO_COMPONENTS` | `$PURRTRAIT/libs/astro-components`                                    | `@purrtrait/astro-components` — `serializeDeclaration` tests.  |
| `$PURRCEPTION`      | `$WORKSPACE/checkouts/purrception`                                    | Purrception checkout — source of `@purrception/lang-ts@0.2.0`. |
| `$PLAN`             | `$PURRTRAIT/_backlog/6-plan/plan-code-renderer-constant-declarations` | This plan and its instructions.                                |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `serialize-constant-declarations`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

`@purrtrait/lang-ts` serializes `constant` declarations (`DeclarationKind` `'constant'`, node `{ type: TypeExpressionNode } & JsDocData`) as signature-only TypeScript `const <Name>: <Type>` from the declaration name and `node.type`, with no initializer, no `declare`, no `export`, and no trailing semicolon. `@purrtrait/astro-components` proves the output end-to-end through `serializeDeclaration` with a `BLOCK_TYPES: Set<string>` fixture, and both packages pin `@purrception/lang-ts@0.2.0`.

## Mandatory Reading

- Guide: `$PURRTRAIT/_guide.md` — Setting Up, Verifying Step, Verifying Completion.
- Guide: `$WORKSPACE/_guide.md` — Setting Up, Writing Commit Message, Verifying Completion.
- Conventions: TypeScript — `$PURRTRAIT/node_modules/@noodlestan/conventions-typescript/art/index.md`.
- Conventions: Unit Tests — `$PURRTRAIT/node_modules/@noodlestan/conventions-unit-tests/art/index.md`.
- Conventions: Commit Messages — `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
- Plan: `$PLAN/plan.md` — Evidence, Findings, Decisions, and this iteration.
- Predecessor plan: `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections/plan.md` — the `constant` declaration model contract.
- Reference: `$LANG_TS/src/layout/private/layoutDeclaration.ts` — the declaration-kind switch where `case 'constant'` is added.
- Reference: `$LANG_TS/src/layout/private/declarations/layoutFunctionDeclaration.ts` — the non-function `const name: Type` branch the constant layout mirrors.
- Reference: `$LANG_TS/src/layout/private/declarations/layoutComponentDeclaration.ts` and `layoutTypeDeclaration.ts` — token helper usage (`keywordToken`, `spaceToken`, `identifierToken`, `symbolToken`, `layoutExpression`).
- Reference: `$LANG_TS/src/layout/private/declarations/index.ts` — declarations barrel to extend.
- Reference: `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.ts` and `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.test.ts` — the public serialization path and the existing test style to extend.
- Reference: `$ASTRO_COMPONENTS/src/components/CodeBlock.astro` — consumer of `serializeDeclaration` used by astro-docs.

- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Setting Up

**Purpose:** Prepare the execution environment.

**Instructions:** (From `$PURRTRAIT/_guide.md`)

Run from the `$PURRTRAIT` root:

```bash
npm ci # to install dependencies.
```

If it fails, resolve the issue before proceeding.

### Writing Commit Message

**Purpose:** Write standardized message according to context conventions.

**Instructions:** (From `$WORKSPACE/_guide.md`)

1. Read commit message conventions from `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
2. Write the message following the rules defined there.

### Verifying Step

**Purpose:** Confirms that a step is correct before continuing.

**Instructions:** (From `$PURRTRAIT/_guide.md`)

From `$LANG_TS/` and `$ASTRO_COMPONENTS/`:

```bash
npm run lint:fix # to fix formatting issues automatically
npm run lint # to report other issues (prettier, eslint, tsc --noEmit)
npm run test:ci # to run the package tests with coverage thresholds
npm run build # to produce a full build
npm run ci # to lint, build, and test with coverage
```

From `$PURRTRAIT/`:

```bash
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
```

### Verifying Completion

**Purpose:** Confirms that the work item has been completed and satisfies its intended outcome.

**Instructions:** (From `$PURRTRAIT/_guide.md`)

Runs automatically on pre-commit hook (from the repository root `$PURRTRAIT/`):

```bash
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
```

---

## Changes

Add the `constant` declaration layout in `@purrtrait/lang-ts`, dispatch it from `layoutDeclaration`, bump the `@purrception/lang-ts` pins to `0.2.0`, and cover the behaviour with a `serializeDeclaration` test in `@purrtrait/astro-components`. No version bump (the release iteration owns versions).

- Step 1 / 6 — Bump `@purrception/lang-ts` to `0.2.0` and verify the published API
- Step 2 / 6 — Add `layoutConstantDeclaration`
- Step 3 / 6 — Dispatch the `constant` kind in `layoutDeclaration`
- Step 4 / 6 — Add the `constant` fixture test in `@purrtrait/astro-components`
- Step 5 / 6 — Run the purrtrait CI
- Step 6 / 6 — Commit `serialize-constant-declarations`

## Steps

Run commands from `$PURRTRAIT/` unless stated otherwise.

### Step `1 / 6` — Bump `@purrception/lang-ts` to `0.2.0` and verify the published API

- In `$LANG_TS/package.json`: set `"@purrception/lang-ts": "0.2.0"` under `dependencies` (replacing `0.1.1`).
- In `$ASTRO_COMPONENTS/package.json`: set `"@purrception/lang-ts": "0.2.0"` under `devDependencies` (replacing `0.1.1`).
- From `$PURRTRAIT/`: run `npm install` to sync `$PURRTRAIT/package-lock.json`.
- Verify the installed package (`$PURRTRAIT/node_modules/@purrception/lang-ts/package.json`) reports version `0.2.0` and that `$PURRTRAIT/node_modules/@purrception/lang-ts/src/declaration/types.ts` exports `DeclarationKind` with `'constant'`, `ConstantTypeNode`, `ConstantDeclaration`, and that `isConstantDeclaration` is exported from the declaration helpers barrel. If the package is not published or the API is missing, STOP and REPORT A BLOCKER with the version and grep output.

### Step `2 / 6` — Add `layoutConstantDeclaration`

Create `$LANG_TS/src/layout/private/declarations/layoutConstantDeclaration.ts`:

```ts
import type { ConstantDeclaration } from '@purrception/lang-ts';
import type { CodeLayoutNode } from '@purrtrait/code-renderer';

import type { LangTsLayoutContext } from '../../../private';
import { identifierToken, keywordToken, spaceToken, symbolToken } from '../layout';
import { layoutExpression } from '../layoutExpression';

export function layoutConstantDeclaration(
  context: LangTsLayoutContext,
  declaration: ConstantDeclaration,
): CodeLayoutNode[] {
  const { name, node } = declaration;

  return [
    keywordToken('const'),
    spaceToken(),
    identifierToken(name),
    symbolToken(':'),
    spaceToken(),
    ...layoutExpression(context, node.type),
  ];
}
```

- RULE: do NOT emit `declare`, `export`, a trailing semicolon, or any initializer value. The constant node only carries `{ type }` plus JSDoc fields; `node.type` is the sole type source.
- Expected serialization for `BLOCK_TYPES` with type `{ kind: 'ref', ref: 'Set', params: [{ kind: 'primitive', primitive: 'string' }] }` is exactly `const BLOCK_TYPES: Set<string>`.
- Add `export * from './layoutConstantDeclaration';` to `$LANG_TS/src/layout/private/declarations/index.ts` (keep the generated `// @index(...)` comment header).

### Step `3 / 6` — Dispatch the `constant` kind in `layoutDeclaration`

In `$LANG_TS/src/layout/private/layoutDeclaration.ts`:

1. Add `ConstantDeclaration` to the type import list from `@purrception/lang-ts`.
2. Import `layoutConstantDeclaration` from `./declarations` (or `./declarations/layoutConstantDeclaration`, matching the existing imports).
3. Add the case before the closing brace of the `switch`:

```ts
case 'constant':
	return layoutConstantDeclaration(context, declaration as ConstantDeclaration);
```

- Existing cases `type`, `function`, `component`, and `interface` remain unchanged.
- Expected outcome: serializing a `kind: 'constant'` declaration through `tsCodeLayout` no longer logs `Invalid node:` or throws `Invalid node.`.

### Step `4 / 6` — Add the `constant` fixture test in `@purrtrait/astro-components`

In `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.test.ts`:

1. Import `ConstantDeclaration` as a type from `@purrception/lang-ts` alongside the existing type imports.
2. Add a fixture mirroring `BLOCK_TYPES` from `@art-md/parser`:

```ts
const makeConstantDeclarationFixture = (): ConstantDeclaration => {
  return {
    at: 'fixture.ts#BLOCK_TYPES',
    lang: PurrceptionLanguageId,
    name: 'BLOCK_TYPES',
    private: false,
    kind: 'constant',
    node: {
      description: 'Block node types known to the parser.',
      type: {
        kind: 'ref',
        ref: 'Set',
        params: [{ kind: 'primitive', primitive: 'string' }],
      },
    },
  };
};
```

3. Add a test that asserts the exact serialized signature:

```ts
it('FOR a constant declaration it serializes the signature without an initializer', () => {
  const declaration = makeConstantDeclarationFixture();

  const code = serializeDeclaration(declaration);

  expect(code).toBe('const BLOCK_TYPES: Set<string>');
});
```

4. Follow the unit-test conventions (test names, spacing) and keep existing tests untouched.

### Step `5 / 6` — Run the purrtrait CI

Run from the `$PURRTRAIT` root:

```bash
npm run lint:fix # autofix formatting
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
```

All commands must pass. Pay attention to prettier formatting of the new `.ts` file, `tsc --noEmit` in `$LANG_TS` and `$ASTRO_COMPONENTS`, and the `serializeDeclaration` test suite. If a failure cannot be fixed within this iteration's scope, REPORT A BLOCKER with the failing output.

### Step `6 / 6` — Commit `serialize-constant-declarations`

---

#### Commit: `serialize-constant-declarations`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
build(lang-ts): Serialize constant declarations.

- Add layoutConstantDeclaration and dispatch the constant kind.
- Cover BLOCK_TYPES serialization through serializeDeclaration.
```

Stage only `libs/lang-ts/package.json`, `libs/lang-ts/src/layout/private/declarations/layoutConstantDeclaration.ts`, `libs/lang-ts/src/layout/private/declarations/index.ts`, `libs/lang-ts/src/layout/private/layoutDeclaration.ts`, `libs/astro-components/package.json`, `libs/astro-components/src/lib/serializeDeclaration.test.ts`, and `package-lock.json`. Nothing else may be staged.

RULE: The commit message MUST be used verbatim. Do not add, remove, or reword any line.

## Final Verification

- Verify that the commit was created and NOT pushed according to the commit policy (`NOPUSH`).
- Verify `$LANG_TS/package.json` and `$ASTRO_COMPONENTS/package.json` pin `@purrception/lang-ts` to `0.2.0`.
- Verify `$LANG_TS/src/layout/private/layoutDeclaration.ts` has a `case 'constant'` dispatching to `layoutConstantDeclaration`, and `$LANG_TS/src/layout/private/declarations/index.ts` exports it.
- Verify `serializeDeclaration` for the `BLOCK_TYPES` fixture returns exactly `const BLOCK_TYPES: Set<string>` (no `declare`, no `export`, no `;`, no initializer).
- Verify `npm run ci` and `npm run peer:check` pass at `$PURRTRAIT/` root.
- Verify no package version was changed in this iteration.
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section.
- Report according to the "How to Report Back to the Delegator" instructions.
