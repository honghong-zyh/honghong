# AGENTS.md

## Cursor Cloud specific instructions

**FastMoss Dashboard** is a static single-page React + Vite + TypeScript + Tailwind CSS frontend app. No backend, database, Docker, or environment variables are needed.

### Key commands

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (Vite on port 5173) |
| Type check | `npx tsc --noEmit` |
| Build | `npm run build` (runs `tsc && vite build`) |
| Preview build | `npm run preview` |

### Notes

- There is no linter (`eslint`) configured in `package.json` scripts; `tsc --noEmit` is the primary static check.
- All data is hardcoded in components — no API calls or auth flows exist.
- To expose the dev server to the browser in cloud environments, run `npx vite --host 0.0.0.0 --port 5173`.
- The project uses `package-lock.json` (npm). Do not use yarn or pnpm.
