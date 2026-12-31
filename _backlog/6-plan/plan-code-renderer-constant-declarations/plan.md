# Plan: Code-Renderer Constant Declarations

**ID:** `code-renderer-constant-declarations`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Skill:** `write-plan`

**Purpose:** Teach `@purrtrait/code-renderer` (and thereby `CodeBlock.astro`) to serialize `constant` declarations as signature-only code, and verify interface declaration serialization end-to-end.

**Description:** Draft skeleton (2026-12-31) from the Art MD three-layer docs audit (corrections 1, 4). Cross-repo programme registered in `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, "Programme — Extraction Corrections"). Refinement is delegated planning work — see that entry for the assignment.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

## Summary

`CodeBlock` renders declarations by kind in the code-renderer. The new `constant` kind (type + JSDoc, initializer deliberately unmodelled) needs a serialization case producing e.g. `declare const BLOCK_TYPES: Set<string>;`. Interfaces already have a kind/node shape — verify their rendered output (heritage + members) with evidence rather than assuming, since docs type sections will start receiving them.

## Context

### Upstream Work

| Kind        | Path                                                                                                           | Role                                                             |
| ----------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Parking Lot | `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, Extraction Corrections programme)                        | Cross-repo tracker + dependency order                            |
| Audit       | `$ARTIFICIALS_WEB_PLANNING/_backlog/1-done/plan-non-module-entities/non-module-entities__audit-art-md-docs.md` | Corrections 1, 4 + render evidence                               |
| Milestone   | `$ARTIFICIALS_WEB_PLANNING/_roadmap/3-now/milestone-art-md-hello-word/milestone.md` Phase 4                    | Tracks this plan (no local milestone created, per user)          |
| Plan        | `checkouts/purrception/_backlog/4-next/plan-extraction-corrections/plan.md`                                    | Predecessor: `constant` kind/node contract                       |
| Plan        | `checkouts/noodlestan-web/_backlog/3-now/plan-astro-docs-constants-section/plan.md`                            | Sibling consumer: astro-docs `ConstantsSection` uses `CodeBlock` |

## Scope

### (Scope) Package: code-renderer

- Serialization case for `constant` declarations (signature-only from `node.type`; initializer contents are not in the model and must not be invented).
- Verification (with fixture/test evidence) that `interface` declarations serialize correctly (generics, heritage, members); fix only gaps found.
- Publish pause after execution; astro-docs and website pins consume it downstream.

### Out of Scope

- Extraction/model changes (purrception plan), section components (noodlestan-web plan).

## Work

### Next

Draft only. Next: contextualise and draft iterations/instructions with `write-plan` (delegated planning; assignment in the md parking lot programme entry), in parallel with the noodlestan-web plan once the purrception `constant` contract is drafted.

### Blockers

- `constant` kind must exist in a published `@purrception/lang-ts` before execution.
