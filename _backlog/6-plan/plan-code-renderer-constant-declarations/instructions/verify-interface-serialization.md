# Instructions: `verify-interface-serialization`

**Plan:** `code-renderer-constant-declarations`

**Iteration Id:** `verify-interface-serialization`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/verify-interface-serialization__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `verify-interface-serialization`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

This section lists the path variables used in this instruction file. All file references in this instructions file MUST use these variables — never bare filesystem paths.

| Variable            | Resolved Path                                                         | Purpose                                                        |
| ------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| `$WORKSPACE`        | Current working directory                                             | Workspace root directory.                                      |
| `$PURRTRAIT`        | `$WORKSPACE/checkouts/purrtrait`                                      | Purrtrait monorepo checkout.                                   |
| `$LANG_TS`          | `$PURRTRAIT/libs/lang-ts`                                             | `@purrtrait/lang-ts` — interface and type declaration layouts. |
| `$ASTRO_COMPONENTS` | `$PURRTRAIT/libs/astro-components`                                    | `@purrtrait/astro-components` — `serializeDeclaration` tests.  |
| `$PLAN`             | `$PURRTRAIT/_backlog/6-plan/plan-code-renderer-constant-declarations` | This plan and its instructions.                                |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `verify-interface-serialization`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Interface declarations serialize correctly through `serializeDeclaration` (the path used by `CodeBlock.astro`), proven by fixture-driven tests, with the two gaps found during verification fixed:

- no space before `{` when `node.heritage` is absent (`interface Person{ ... }`);
- own generic parameters treated as linkable references inside generic constraints/defaults because `layoutGenerics` received the outer context.

Type alias generic constraints get the same context fix for parity.

## Mandatory Reading

- Guide: `$PURRTRAIT/_guide.md` — Setting Up, Verifying Step, Verifying Completion.
- Guide: `$WORKSPACE/_guide.md` — Setting Up, Writing Commit Message, Verifying Completion.
- Conventions: TypeScript — `$PURRTRAIT/node_modules/@noodlestan/conventions-typescript/art/index.md`.
- Conventions: Unit Tests — `$PURRTRAIT/node_modules/@noodlestan/conventions-unit-tests/art/index.md`.
- Conventions: Commit Messages — `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
- Plan: `$PLAN/plan.md` — Evidence (interface spacing and generic context probes) and Decisions.
- Source: `$LANG_TS/src/layout/private/declarations/layoutInterfaceDeclaration.ts` — `layoutGenerics(context, node.generic)`, conditional space `...(node.heritage ? [spaceToken()] : [])`, and `symbolToken('{')`.
- Source: `$LANG_TS/src/layout/private/declarations/layoutTypeDeclaration.ts` — `layoutGenerics(context, node.generic)` with the same outer-context issue.
- Source: `$LANG_TS/src/layout/private/generics/layoutGenerics.ts` — constraints/defaults use the context passed as its first argument.
- Source: `$LANG_TS/src/layout/private/layout/helpers/shouldLinkToken.ts` and `$LANG_TS/src/layout/private/layout/typeRefToken.ts` — generic parameter names in `context.genericParams` are not linked.
- Source: `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.test.ts` — existing test style and fixtures to extend.
- Source: `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.ts` — `serializeDeclaration` wraps `createCodeSerializer` with `linker: () => undefined`; to observe linker symbols you may use `createCodeRendererOptions` / `createCodeSerializer` from `@purrtrait/code-renderer` with `tsCodeLayout` / `PurrceptionLanguageId` from `@purrtrait/lang-ts` directly in the test.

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

### Writing Commit Message

**Purpose:** Write standardized message according to context conventions.

**Instructions:** (From `$WORKSPACE/_guide.md`)

1. Read commit message conventions from `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
2. Write the message following the rules defined there.

### Verifying Step

**Purpose:** Confirms that a step is correct before continuing.

**Instructions:** (From `$PURRTRAIT/_guide.md`)

From `$ASTRO_COMPONENTS/` and `$LANG_TS/`:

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

Verify interface serialization with fixtures, capture the pre-fix failures, then fix the spacing and generic-context gaps in `@purrtrait/lang-ts`. No version bump (the release iteration owns versions).

- Step 1 / 6 — Add interface and generic-linker fixtures (expect failure before the fix)
- Step 2 / 6 — Fix `layoutInterfaceDeclaration` spacing and generic context
- Step 3 / 6 — Fix `layoutTypeDeclaration` generic context
- Step 4 / 6 — Re-run tests and confirm exact outputs
- Step 5 / 6 — Run the purrtrait CI
- Step 6 / 6 — Commit `verify-interface-serialization`

## Steps

Run commands from `$PURRTRAIT/` unless stated otherwise.

### Step `1 / 6` — Add interface and generic-linker fixtures (expect failure before the fix)

In `$ASTRO_COMPONENTS/src/lib/serializeDeclaration.test.ts`:

1. Import `InterfaceDeclaration` and `TypeExpressionDeclaration` as types from `@purrception/lang-ts`, and import `createCodeRendererOptions`, `createCodeSerializer` from `@purrtrait/code-renderer` plus `PurrceptionLanguageId`, `tsCodeLayout` from `@purrtrait/lang-ts` (the file already imports `PurrceptionLanguageId`).
2. Add an interface fixture with optional member and no heritage:

```ts
const makeInterfaceDeclarationFixture = (): InterfaceDeclaration => {
  return {
    at: 'fixture.ts#Person',
    lang: PurrceptionLanguageId,
    name: 'Person',
    private: false,
    kind: 'interface',
    node: {
      description: 'A person record.',
      members: {
        name: { type: { kind: 'primitive', primitive: 'string' } },
        age: { optional: true, type: { kind: 'primitive', primitive: 'number' } },
      },
    },
  };
};
```

3. Add a generic interface fixture with own-parameter constraint, generics, and two heritage entries:

```ts
const makeGenericInterfaceDeclarationFixture = (): InterfaceDeclaration => {
  return {
    at: 'fixture.ts#Child',
    lang: PurrceptionLanguageId,
    name: 'Child',
    private: false,
    kind: 'interface',
    node: {
      generic: [
        { name: 'T', constraint: { kind: 'primitive', primitive: 'string' } },
        { name: 'U', constraint: { kind: 'ref', ref: 'T' } },
      ],
      heritage: [
        { kind: 'ref', ref: 'Base' },
        { kind: 'ref', ref: 'Other' },
      ],
      members: {
        value: { type: { kind: 'ref', ref: 'U' } },
      },
    },
  };
};
```

4. Add a generic type alias fixture with an own-parameter constraint:

```ts
const makeGenericTypeDeclarationFixture = (): TypeExpressionDeclaration => {
  return {
    at: 'fixture.ts#Box',
    lang: PurrceptionLanguageId,
    name: 'Box',
    private: false,
    kind: 'type',
    node: {
      kind: 'object',
      generic: [{ name: 'T' }, { name: 'U', constraint: { kind: 'ref', ref: 'T' } }],
      members: {
        value: { type: { kind: 'ref', ref: 'U' } },
      },
    },
  };
};
```

5. Add exact-output tests (these MUST FAIL before the fixes in Steps 2–3):

```ts
it('FOR an interface declaration it serializes the interface body with spacing', () => {
  const declaration = makeInterfaceDeclarationFixture();

  const code = serializeDeclaration(declaration);

  expect(code).toBe('interface Person { name: string; age?: number; }');
});

it('FOR a generic interface declaration it serializes generics and heritage', () => {
  const declaration = makeGenericInterfaceDeclarationFixture();

  const code = serializeDeclaration(declaration);

  expect(code).toBe(
    'interface Child<T extends string, U extends T> extends Base, Other { value: U; }',
  );
});
```

Before Step 2, record the actual failure output in your report (expected evidence: `interface Person{ name: string; age?: number; }`).

6. Add a linker-symbols test using the code-renderer directly so the generic context is observable:

```ts
it('WHEN linkers are enabled it does not link own generic parameters', () => {
  const rendererOptions = createCodeRendererOptions({
    langs: [tsCodeLayout],
    linker: (_context, value) => `https://docs.example/${value}`,
  });
  const serializer = createCodeSerializer(rendererOptions, { columns: 120 });
  const declaration = makeGenericInterfaceDeclarationFixture();

  const output = serializer.serialize(PurrceptionLanguageId, declaration);

  expect(output.code).toContain(
    'interface Child<T extends string, U extends T> extends Base, Other',
  );
  expect(output.symbols.has('T')).toBe(false);
  expect(output.symbols.has('U')).toBe(false);
  expect(output.symbols.get('Base')).toBe('https://docs.example/Base');
  expect(output.symbols.get('Other')).toBe('https://docs.example/Other');
});
```

Before Step 2, this test MUST FAIL because `output.symbols` contains `T` (`layoutGenerics` received the outer context).

7. Add an equivalent generic type alias linker test asserting `output.symbols.has('T') === false` and `output.symbols.has('U') === false`.

### Step `2 / 6` — Fix `layoutInterfaceDeclaration` spacing and generic context

In `$LANG_TS/src/layout/private/declarations/layoutInterfaceDeclaration.ts`:

1. Pass `genericCtx` to `layoutGenerics`:

```ts
...layoutGenerics(genericCtx, node.generic),
```

(replacing `...layoutGenerics(context, node.generic),`).

2. Replace the conditional space before the opening brace:

```ts
...(node.heritage ? [spaceToken()] : []),
symbolToken('{'),
```

with an unconditional space:

```ts
spaceToken(),
symbolToken('{'),
```

Keep the `extends` prefix conditional on `node.heritage?.length` and the heritage expression list unchanged, so `interface Person { ... }`, `interface Child<...> extends Base, Other { ... }`, and `interface Empty { ... }` all keep exactly one space before `{`.

3. Do not change `members` semantics, member separators, or the `node.heritage ? ... : ...` handling of an empty array beyond the unconditional space (an empty heritage array still produces no `extends` clause).

### Step `3 / 6` — Fix `layoutTypeDeclaration` generic context

In `$LANG_TS/src/layout/private/declarations/layoutTypeDeclaration.ts`:

- Pass `genericCtx` to `layoutGenerics`:

```ts
...layoutGenerics(genericCtx, node.generic),
```

(replacing `...layoutGenerics(context, node.generic),`).

### Step `4 / 6` — Re-run tests and confirm exact outputs

From `$ASTRO_COMPONENTS/`:

```bash
npm run lint:fix
npm run test:ci
```

All added tests must pass. Confirm the exact outputs match:

- `interface Person { name: string; age?: number; }`
- `interface Child<T extends string, U extends T> extends Base, Other { value: U; }`
- `const BLOCK_TYPES: Set<string>` (from the previous iteration's fixture)
- In the linker test, `T` and `U` are absent from `output.symbols`; heritage refs (`Base`, `Other`) are present.

### Step `5 / 6` — Run the purrtrait CI

Run from the `$PURRTRAIT` root:

```bash
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
```

All commands must pass. If a failure cannot be fixed within this iteration's scope, REPORT A BLOCKER with the failing output.

### Step `6 / 6` — Commit `verify-interface-serialization`

---

#### Commit: `verify-interface-serialization`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
fix(lang-ts): Fix interface serialization spacing and generic context.

- Emit a space before the interface body regardless of heritage.
- Pass the generic context to generic constraints in interfaces and type aliases.
```

Stage only `libs/lang-ts/src/layout/private/declarations/layoutInterfaceDeclaration.ts`, `libs/lang-ts/src/layout/private/declarations/layoutTypeDeclaration.ts`, and `libs/astro-components/src/lib/serializeDeclaration.test.ts`. Nothing else may be staged.

RULE: The commit message MUST be used verbatim. Do not add, remove, or reword any line.

## Final Verification

- Verify that the commit was created and NOT pushed according to the commit policy (`NOPUSH`).
- Verify the pre-fix failures were captured in the report: `interface Person{ ... }` and `output.symbols` including `T`.
- Verify `layoutInterfaceDeclaration.ts` passes `genericCtx` to `layoutGenerics` and emits a space before `{` unconditionally.
- Verify `layoutTypeDeclaration.ts` passes `genericCtx` to `layoutGenerics`.
- Verify `serializeDeclaration` returns exactly `interface Person { name: string; age?: number; }` and `interface Child<T extends string, U extends T> extends Base, Other { value: U; }`.
- Verify `npm run ci` and `npm run peer:check` pass at `$PURRTRAIT/` root, and no package version was changed in this iteration.
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section.
- Report according to the "How to Report Back to the Delegator" instructions.
