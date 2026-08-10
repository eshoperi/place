# Place Calculator

A mobile-first, static scientific calculator and unit-conversion app. It is built with React and TypeScript, and all computations happen in the browser—no account, server, analytics, or persisted calculation history.

## Current scope

- Large, touch-friendly Android-inspired calculator controls
- Basic arithmetic and expression evaluation
- A foundation for scientific functions, hexadecimal and binary work, and unit conversion
- Static-host-friendly output for GitHub Pages or any other static web host

The detailed scientific, base-conversion, and unit categories are intentionally still being defined. The interface marks incomplete functionality clearly rather than implying it is ready.

## Development

Requires Node.js 20 or later.

```sh
npm install
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`.

## Build and preview

```sh
npm run build
npm run preview
```

The deployable static files are written to `dist/`. Upload that directory to any static host. For GitHub Pages project hosting, configure Vite's `base` option to `/place/` before building.

## License

This project is licensed under the [MIT License](LICENSE).
