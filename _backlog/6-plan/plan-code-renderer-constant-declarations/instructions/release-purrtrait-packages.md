# Instructions: `release-purrtrait-packages`

**Plan:** `code-renderer-constant-declarations`

**Iteration Id:** `release-purrtrait-packages`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/release-purrtrait-packages__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `release-purrtrait-packages`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

This section lists the path variables used in this instruction file. All file references in this instructions file MUST use these variables — never bare filesystem paths.

| Variable            | Resolved Path                                                         | Purpose                                            |
| ------------------- | --------------------------------------------------------------------- | -------------------------------------------------- |
| `$WORKSPACE`        | Current working directory                                             | Workspace root directory.                          |
| `$PURRTRAIT`        | `$WORKSPACE/checkouts/purrtrait`                                      | Purrtrait monorepo checkout.                       |
| `$LANG_TS`          | `$PURRTRAIT/libs/lang-ts`                                             | `@purrtrait/lang-ts` released as `0.0.13`.         |
| `$ASTRO_COMPONENTS` | `$PURRTRAIT/libs/astro-components`                                    | `@purrtrait/astro-components` released as `0.0.2`. |
| `$PLAN`             | `$PURRTRAIT/_backlog/6-plan/plan-code-renderer-constant-declarations` | This plan and its instructions.                    |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `release-purrtrait-packages`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

`@purrtrait/lang-ts@0.0.13` and `@purrtrait/astro-components@0.0.2` are prepared as releases (versions, dependency pin, CHANGELOG entries, package record pins, lockfile), committed but NOT published. Publishing pauses for the user before the noodlestan-web plan executes (`@noodlestan/astro-docs` pins `@purrtrait/astro-components@0.0.2`).

## Mandatory Reading

- Guide: `$PURRTRAIT/_guide.md` — Setting Up, Verifying Step, Verifying Completion.
- Guide: `$WORKSPACE/_guide.md` — Setting Up, Writing Commit Message, Verifying Completion.
- Conventions: Commit Messages — `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
- Plan: `$PLAN/plan.md` — Evidence, Decisions, Findings, and this iteration.
- Reference: `$LANG_TS/package.json` and `$LANG_TS/CHANGELOG.md` — current version `0.0.12` and changelog style.
- Reference: `$ASTRO_COMPONENTS/package.json` and `$ASTRO_COMPONENTS/CHANGELOG.md` — current version `0.0.1`, `@purrtrait/lang-ts` pin `0.0.12`, and changelog style.
- Reference: `$LANG_TS/_records/package.art` — currently records the stale entry `@purrception/lang-ts @ 0.0.12`.
- Reference: `$ASTRO_COMPONENTS/_records/package.art` — currently records stale pins `@purrtrait/lang-ts @ 0.0.11` and `@purrception/lang-ts @ 0.1.1`.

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

Prepare both releases (`@purrtrait/lang-ts` `0.0.13`, `@purrtrait/astro-components` `0.0.2`) with CHANGELOG entries, package record pin corrections, and a synced lockfile. Do NOT publish anything (publish pause).

- Step 1 / 5 — Release `@purrtrait/lang-ts@0.0.13`
- Step 2 / 5 — Commit `release-lang-ts`
- Step 3 / 5 — Release `@purrtrait/astro-components@0.0.2`
- Step 4 / 5 — Commit `release-astro-components`
- Step 5 / 5 — Verify the publish pause

## Steps

Run commands from `$PURRTRAIT/` unless stated otherwise.

### Step `1 / 5` — Release `@purrtrait/lang-ts@0.0.13`

- In `$LANG_TS/package.json`: set `"version": "0.0.13"` (from `0.0.12`).
- In `$LANG_TS/CHANGELOG.md`: add a new section above `## 0.0.12`:

  ```md
  ## 0.0.13

  ### Added

  - **Constant declarations** — `layoutConstantDeclaration` serializes `constant` declarations as signature-only TypeScript (`const NAME: Type`) from the declaration name and `node.type`; `layoutDeclaration` dispatches `case 'constant'`.

  ### Fixed

  - **Interface declaration spacing** — a space is always emitted before `{`, including interfaces without an `extends` clause (previously `interface Person{ ... }`).

  ### Changed

  - **Generic constraint context** — interface and type alias generics are laid out with their own generic parameters in context, so constraints and defaults referencing them are not treated as linkable type references.
  - **Dependency pin** — `@purrception/lang-ts` bumped to `0.2.0`.
  ```

- In `$LANG_TS/_records/package.art`: under `**Dependencies:**` → `- Runtime:`, correct the stale entry `@purrception/lang-ts` @ `0.0.12` to `@purrception/lang-ts` @ `0.2.0`; keep `@purrtrait/code-renderer` @ `0.0.11` unchanged.
- Run `npm install` from `$PURRTRAIT/` to sync `$PURRTRAIT/package-lock.json`.

### Step `2 / 5` — Commit `release-lang-ts`

---

#### Commit: `release-lang-ts`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
release(lang-ts): 0.0.13.

- Add constant declaration layout.
- Fix interface serialization spacing and generic context.
- Pin @purrception/lang-ts@0.2.0.
```

Stage only `libs/lang-ts/package.json`, `libs/lang-ts/CHANGELOG.md`, `libs/lang-ts/_records/package.art`, and `package-lock.json`. Do not publish.

Run the pre-commit verification:

```bash
cd $PURRTRAIT && npm run ci && npm run peer:check
```

### Step `3 / 5` — Release `@purrtrait/astro-components@0.0.2`

- In `$ASTRO_COMPONENTS/package.json`:
  - set `"version": "0.0.2"` (from `0.0.1`);
  - set `"@purrtrait/lang-ts": "0.0.13"` under `dependencies` (from `0.0.12`).
- In `$ASTRO_COMPONENTS/CHANGELOG.md`: add a new section above `## 0.0.1`:

  ```md
  ## 0.0.2

  ### Added

  - **Constant declarations** — `serializeDeclaration` / `CodeBlock.astro` serialize `constant` declarations (via `@purrtrait/lang-ts@0.0.13`) as signature-only `const NAME: Type`, with fixtures for `BLOCK_TYPES: Set<string>`.

  ### Fixed

  - **Interface declaration serialization** — fixture-driven tests for interfaces without heritage, generic constraints, and heritage, asserting spacing and that own generic parameters are not linked.

  ### Changed

  - **Dependency pins** — `@purrtrait/lang-ts` `0.0.13`; devDependency `@purrception/lang-ts` `0.2.0`.
  ```

- In `$ASTRO_COMPONENTS/_records/package.art`: under `**Dependencies:**`:
  - `- Runtime:` set `@purrtrait/lang-ts` @ `0.0.13` (from `0.0.11`) and keep `@purrtrait/code-renderer` @ `0.0.11` and `marked` @ `18.1.2`;
  - `- Dev:` set `@purrception/lang-ts` @ `0.2.0` (from `0.1.1`).
- Run `npm install` from `$PURRTRAIT/` to sync `$PURRTRAIT/package-lock.json`.

### Step `4 / 5` — Commit `release-astro-components`

---

#### Commit: `release-astro-components`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
release(astro-components): 0.0.2.

- Pin @purrtrait/lang-ts@0.0.13.
```

Stage only `libs/astro-components/package.json`, `libs/astro-components/CHANGELOG.md`, `libs/astro-components/_records/package.art`, and `package-lock.json`. Do not publish.

Run the pre-commit verification:

```bash
cd $PURRTRAIT && npm run ci && npm run peer:check
```

### Step `5 / 5` — Verify the publish pause

Confirm nothing was published (both new versions must still be absent from npm):

```bash
npm view @purrtrait/lang-ts@0.0.13 version 2>&1 || true
npm view @purrtrait/astro-components@0.0.2 version 2>&1 || true
```

Both commands must fail with a not-found/404 response. RULE: Do NOT run `npm publish` in this iteration. The user publishes both packages after reviewing the commits, and the noodlestan-web plan starts only after they are published.

## Final Verification

- Verify that both commits were created and NOT pushed according to their policy (`NOPUSH`).
- Verify `npm run ci` and `npm run peer:check` pass at the `$PURRTRAIT/` root.
- Verify `$LANG_TS/package.json` is `0.0.13`, `$ASTRO_COMPONENTS/package.json` is `0.0.2` and pins `@purrtrait/lang-ts` to `0.0.13`, both CHANGELOGs have their new sections, both package records carry the updated pins, and `$PURRTRAIT/package-lock.json` is committed in sync.
- Verify neither `@purrtrait/lang-ts@0.0.13` nor `@purrtrait/astro-components@0.0.2` was published (`npm view` 404s).
- Execute the **Verifying Completion** step as defined in the "Operating Instructions" section.
- Report according to the "How to Report Back to the Delegator" instructions.
