# CHANGELOG

## 0.0.13

### Added

- **Constant declarations** — `layoutConstantDeclaration` serializes `constant` declarations as signature-only TypeScript (`const NAME: Type`) from the declaration name and `node.type`; `layoutDeclaration` dispatches `case 'constant'`.

### Fixed

- **Interface declaration spacing** — a space is always emitted before `{`, including interfaces without an `extends` clause (previously `interface Person{ ... }`).

### Changed

- **Generic constraint context** — interface and type alias generics are laid out with their own generic parameters in context, so constraints and defaults referencing them are not treated as linkable type references.
- **Dependency pin** — `@purrception/lang-ts` bumped to `0.2.0`.

## 0.0.12

### Fixed

- Publish without the `git+ssh` dependency: `@purrception/lang-ts` pinned to `0.1.1` and `@purrtrait/code-renderer` pinned to `0.0.11`, matching the corrected manifest.
