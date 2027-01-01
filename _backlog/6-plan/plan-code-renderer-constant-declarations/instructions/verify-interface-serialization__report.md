# Sub-Agent REPORT (#producer)

**Plan:** `code-renderer-constant-declarations`

**Iteration Id:** `verify-interface-serialization`

**Outcome:** `COMPLETED`

## Evidence

### Changes

#### Files changed

| File                                                                         | Change                                                                                                                                                                                                                                 |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `libs/astro-components/src/lib/serializeDeclaration.test.ts`                 | Add interface fixtures (plain with optional member, generic with own-param constraint and two heritage refs), generic type alias fixture, exact-output tests, and linker-symbol tests for interface and type alias generic parameters. |
| `libs/lang-ts/src/layout/private/declarations/layoutInterfaceDeclaration.ts` | Pass `genericCtx` to `layoutGenerics`; emit `spaceToken()` before `{` unconditionally instead of only when `node.heritage` is truthy.                                                                                                  |
| `libs/lang-ts/src/layout/private/declarations/layoutTypeDeclaration.ts`      | Pass `genericCtx` to `layoutGenerics`.                                                                                                                                                                                                 |

#### Pre-fix failure evidence (Step 1, before Steps 2–3)

Ran `npx vitest run src/lib/serializeDeclaration.test.ts` with the new tests and the HEAD versions of the two layout files. Result: `Test Files 1 failed (1)`, `Tests 3 failed | 5 passed (8)`.

- `FOR an interface declaration it serializes the interface body with spacing`
  - Expected: `"interface Person { name: string; age?: number; }"`
  - Received: `"interface Person{ name: string; age?: number; }"`
- `WHEN linkers are enabled it does not link own generic parameters`
  - `expect(output.symbols.has('T')).toBe(false)` failed: `expected true to be false` (own generic parameter `T` was linked because `layoutGenerics` received the outer context).
- `WHEN linkers are enabled it does not link own generic parameters in type aliases`
  - `expect(output.symbols.has('T')).toBe(false)` failed: `expected true to be false` (same outer-context issue in `layoutTypeDeclaration`).

#### Post-fix verification results (Steps 4–5)

- `$ASTRO_COMPONENTS`: `npm run lint:fix` → `All matched files use Prettier code style!`; `npm run test:ci` → `Test Files 2 passed (2)`, `Tests 10 passed (10)`; coverage 100% statements/branches/functions/lines.
- `$LANG_TS`: `npm run lint:fix` → `All matched files use Prettier code style!`; `npm run test:ci` → `No test files found, exiting with code 0` (as expected, no tests in lang-ts).
- `$PURRTRAIT`: `npm run ci` → `Checking formatting... All matched files use Prettier code style!`, `Tasks: 7 successful, 7 total` (astro-components `src/lib/serializeDeclaration.test.ts (8 tests)` and `src/lib/escapeHtml.test.ts (2 tests)` passed).
- `$PURRTRAIT`: `npm run peer:check` → `apply-rules | apply rules | passed with no findings`, exit 0.
- Pre-commit hook on the commit: `✔️ 0-clean`, `✔️ 1-extract`, `✔️ 2-peer`, `✔️ 3-ci` — `summary: (done in 16.28 seconds)`.
- Exact serialized outputs asserted and passing:
  - `interface Person { name: string; age?: number; }`
  - `interface Child<T extends string, U extends T> extends Base, Other { value: U; }`
  - `const BLOCK_TYPES: Set<string>` (previous iteration fixture still passes)
  - Linker test: `T` and `U` absent from `output.symbols`; `Base` and `Other` linked to `https://docs.example/Base` and `https://docs.example/Other`.
- No package version changed: only the three files above appear in the commit (`git show --name-only`), no `package.json` touched.

#### Commit

- Hash: `c2eb4c119ca0aa7b8c1802b2f5107313e004729e` (`c2eb4c1`)
- Policy: `NOPUSH` — commit created, NOT pushed (`main...origin/main [ahead 2]`; `origin/main` remains `2e6c158`).
- Message (verbatim; bullets written consecutively in ONE `-m` body argument, no blank line between them):

```text
fix(lang-ts): Fix interface serialization spacing and generic context.

- Emit a space before the interface body regardless of heritage.
- Pass the generic context to generic constraints in interfaces and type aliases.
```

- Staged files (`git diff --cached --name-only` before commit): exactly the three files in the table above. Working tree after commit contains only the previous iteration's untracked report.

#### Deviations

- **Generic type alias fixture required a constraint.** The instruction's fixture used `generic: [{ name: 'T' }, { name: 'U', constraint: { kind: 'ref', ref: 'T' } }]`, but `TypeExpressionGeneric` in `@purrception/lang-ts@0.2.0` declares `constraint: TypeRefNode | PrimitiveNode` as required, so `tsc --noEmit` failed with `src/lib/serializeDeclaration.test.ts(113,14): error TS2741: Property 'constraint' is missing in type '{ name: string; }' but required in type 'TypeExpressionGeneric'.` I added `constraint: { kind: 'primitive', primitive: 'string' }` to `T` (mirroring the generic interface fixture) and updated the test assertion to `type Box<T extends string, U extends T>`. The pre-fix failure still reproduces (T linked in `U`'s constraint before the fix).
- **Pre-existing root Prettier failure from the previous iteration's untracked report.** Running `npm run ci` at `$PURRTRAIT` initially failed at `npm run lint` with `[warn] _backlog/6-plan/plan-code-renderer-constant-declarations/instructions/serialize-constant-declarations__report.md`. That file is untracked output from iteration `serialize-constant-declarations`, outside this iteration's scope, and not mine to modify or commit. To run CI and the pre-commit hook, I moved it to `/tmp` temporarily and restored it byte-identical afterwards; it remains untracked and unchanged. This pre-existing formatting issue will persist on root `npm run ci` while that file is present.

## Blockers (if any)

None.
