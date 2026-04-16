# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.
The main product is a Pokémon Battle Simulator with a React/Vite frontend in `artifacts/pokemon-battle` and an Express + Socket.IO backend in `artifacts/api-server`.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Pokemon Battle Simulator Notes

- Frontend artifact: `artifacts/pokemon-battle`
- API/WebSocket artifact: `artifacts/api-server`
- Accounts are simple local browser accounts stored in `localStorage`; saved teams are tied to the local username.
- The home screen has separate modes for `1v1 CPU`, `Team Builder`, `1v1 Local`, and `Jogar Online`; the old quick battle mode was removed from the main menu.
- The battle UI shows HP percentages, richer hover details, slower turn resolution, and more detailed battle log damage messages.
- Custom Pokémon added: `Henrique` and `Henrique-colossus`, using uploaded image assets and custom abilities `Aura Farm` and `Spiny Body`.
- The API server attaches Socket.IO at `/socket.io`; the API artifact also routes `/socket.io` for online lobby connections.
