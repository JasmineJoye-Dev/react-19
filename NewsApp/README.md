# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Deployment

The GitHub Pages workflow builds `NewsApp` and publishes it to `/react-19/`. In the repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**. The workflow runs on pushes to `main` that change `NewsApp` or the workflow itself.

Vite uses the repository subpath for GitHub Actions builds and `/` for other builds, so Vercel can continue serving from the project root. The React app uses `HashRouter`, so category routes remain client-side and do not require server rewrites on Pages.

`NewsApp/.env.local` can define `VITE_NEWS_API` for local development. Vite embeds `VITE_*` values in browser code, so they are not secrets. NewsAPI's free Developer plan is for development/testing and only enables CORS for localhost; a published app needs a production-compatible provider/plan. For a paid NewsAPI integration, call it through a serverless/backend endpoint with a server-only API key (for example `NEWS_API_KEY`); a proxy does not bypass provider plan restrictions. GitHub Pages is static and cannot host that endpoint.
