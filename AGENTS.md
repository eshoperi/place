# Project guidance

## Product constraints

- This is a Vite + React + TypeScript static application; it must work when hosted as plain static files, including GitHub Pages.
- Keep all calculations in the browser. Do not add a server, account system, analytics, network-dependent calculation, or persisted history/preferences unless the product direction changes.
- The primary use case is quick one-handed mobile use. Preserve large tap targets (at least 44 px), clear contrast, safe-area spacing, and responsive layouts before adding desktop polish.
- The visual starting point is the default Android calculator: dark, restrained, legible, and touch-first. Do not copy proprietary assets.

## Feature direction

- The eventual product includes scientific calculations, unit conversion, hexadecimal, and binary. The complete function list and supported conversion categories are not yet decided.
- Build feature additions as distinct, testable modules. Avoid hard-coding a final navigation structure or representing incomplete functions as working.
- Clearly define precision, error handling, angle modes, base behavior, and unit definitions before implementing a new calculator domain.

## Engineering conventions

- Use TypeScript throughout and keep calculations deterministic and offline.
- Avoid `eval`; if an expression parser is introduced, use a deliberately constrained parser with tests.
- Keep dependencies lean. Prefer browser platform features and small focused modules.
- Run `npm run build` before handing off UI or logic changes.
