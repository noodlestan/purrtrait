# CHANGELOG

## 0.0.2

### Added

- **Constant declarations** — `serializeDeclaration` / `CodeBlock.astro` serialize `constant` declarations (via `@purrtrait/lang-ts@0.0.13`) as signature-only `const NAME: Type`, with fixtures for `BLOCK_TYPES: Set<string>`.

### Fixed

- **Interface declaration serialization** — fixture-driven tests for interfaces without heritage, generic constraints, and heritage, asserting spacing and that own generic parameters are not linked.

### Changed

- **Dependency pins** — `@purrtrait/lang-ts` `0.0.13`; devDependency `@purrception/lang-ts` `0.2.0`.

## 0.0.1

### Added

- First scaffold: Astro components package with `CodeBlock.astro`, serializing declarations through `@purrtrait/code-renderer` and highlighting them with Shiki at build time, and the framework-free `serializeDeclaration` helper.
- Consumes `@purrtrait/lang-ts` `0.0.12`, clean of the `git+ssh` dependency defect.
