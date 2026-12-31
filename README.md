# Purrtrait

> Transform, render and visualize metadata about source code and artefacts.

Collection of tools for rendering code, visualizing metadata, and creating representations for humans and tools.

**Keywords:** metadata, visualization, rendering.

## Languages supported:

Purrtrait contains a code rendering system for codebase metadata extracted with [purrception](https://github.com/noodlestan/purrception).

- **TS(X):** - provide SolidJS-based code layout, in-browser TSX parsing, and editable TSX abstractions.

## Packages

### Libraries

- [@purrtrait/lang-ts](./libs/lang-ts/README.md) — Purrtrait language: support for TypeScript @purrception/lang-ts.
- [@purrtrait/code-renderer](./libs/code-renderer/README.md) — Purrtrait code layout.
- [@purrtrait/solid-code](./libs/solid-code/README.md) — Purrtrait renderers: SolidJS.
- [@purrtrait/view-tsx](./libs/view-tsx/README.md) — Abstractions for modelling editable TSX code.
- [@purrtrait/client-tsx](./libs/client-tsx/README.md) — In-browser TypeScript/TSX parsing and AST utilities.

## Development

### Scripts

- **$** `npm run turbo build` — Build all packages.
- **$** `npm run turbo test` — Run tests in all packages.
- **$** `npm run turbo lint` — Lint all packages (Prettier + ESLint).
- **$** `npm run ci` — Run all CI scripts in all packages.
- **$** `npm run peer:check` — Enforce Noodlestan Commons conventions.

## License

MIT License

Copyright (c) 2025 Noodlestan https://noodlestan.org/

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
