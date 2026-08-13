# HAM Jobs engineering guide

Before changing code, read:

1. `.cursor/rules/ham-jobs-mobile.mdc` — authoritative project rules
2. `docs/ARCHITECTURE.md` — boundaries and data flow
3. Relevant existing implementation and backend contract documentation

The Cursor rule is the single source of truth. This file is a concise human
entry point, not a competing standards document.

## Non-negotiable summary

- TypeScript strict mode; no unjustified `any`.
- Functional React components and correctly scoped hooks.
- Feature code under `src/features/<feature>/`, with UI, model, API, and hooks
  separated.
- One shared HTTP client; no raw `fetch` outside the API service.
- RTK Query owns server state. RxDB owns offline reference data. Secure storage
  owns tokens. Do not duplicate these responsibilities.
- RxDB production SQLite persistence requires approved premium licensing; do
  not substitute the 500-document trial adapter for production.
- Full screens use safe-area primitives and responsive dimensions.
- Shared visual values come from `src/theme`.
- Prefer React Native DevTools; do not add legacy Flipper integration.
- Do not add product features, native modules, or dependencies without a
  concrete requirement.
- Do not commit secrets, environment files, signing keys, or credentials.

Before handoff or commit:

```sh
npm run format
npm run lint
npm run typecheck
npm test
```
