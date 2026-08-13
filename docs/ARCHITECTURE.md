# HAM Jobs architecture

## Scope

HAM Jobs is a React Native application for Indian migrant workers. Step 2
defines engineering boundaries and foundation shells only. Authentication,
onboarding, live API requests, synchronization, and production UI begin in
later approved steps.

The backend contract is authoritative in
[`../../ham-backend-api/docs/frontend-flow.md`](../../ham-backend-api/docs/frontend-flow.md).
Mobile authentication is OTP-only.

## Runtime and tooling

- React Native 0.87 with the New Architecture, Fabric, TurboModules, and Hermes
- React 19 and strict TypeScript
- React Navigation native stack for routing
- Redux Toolkit and RTK Query for server state
- RxDB for offline reference data
- `react-native-keychain` for token storage
- Jest and React Native Testing Library
- ESLint flat config with type-aware TypeScript rules and Prettier
- Built-in React Native DevTools for Hermes/React debugging

Flipper is intentionally absent: native Flipper integration was removed from
modern React Native templates. Use Android Studio or Xcode for native-layer
debugging.

## Source layout

```text
src/
├── app/                  Application composition and providers
├── components/           Shared, feature-neutral UI
├── database/             RxDB types, schemas, and storage boundary
├── features/             Product feature modules
│   └── <feature>/
│       ├── api/          Feature requests through shared HTTP/RTK Query
│       ├── hooks/        Feature-specific stateful logic
│       ├── model/        Types, validation, and pure business logic
│       ├── ui/           Presentational components and screens
│       └── index.ts      Public exports
├── hooks/                Shared hooks
├── navigation/           Root navigation composition
├── services/
│   ├── api/              Shared HTTP client and normalized errors
│   └── storage/          Secure token storage boundary
├── store/                Redux store and RTK Query API slice
├── theme/                Color, spacing, and typography tokens
├── types/                Shared transport and domain types
└── utils/                Pure shared helpers
```

Features import other features only through their `index.ts`. UI, business
logic, and API requests must remain separate.

## Provider tree

```text
SafeAreaProvider
└── Redux Provider
    └── AppNavigator
        └── Placeholder screen
```

An RxDB provider may be added after a production storage adapter is approved.
Database initialization does not belong in render functions.

## HTTP and server-state flow

```text
Feature UI or hook
→ RTK Query endpoint
→ custom RTK baseQuery
→ shared http.get/post/patch/delete
→ apiClient
→ fetch
→ normalized response or ApiClientError
```

`apiClient` is the only owner of the base URL, JSON headers, bearer-token
injection, query serialization, and transport error normalization. Step 2 uses
configuration placeholders and tests with mocked `fetch`; it calls no backend
endpoint.

Development base URLs:

| Target                            | URL                                  |
| --------------------------------- | ------------------------------------ |
| Android emulator                  | `http://10.0.2.2:3000/api`           |
| iOS simulator on the API Mac      | `http://localhost:3000/api`          |
| Physical device on the same Wi-Fi | `http://<developer-lan-ip>:3000/api` |

## State ownership

### RTK Query

RTK Query owns remote server state: HTTP lifecycle, cache, retry/refetch
behavior, loading and error state, and tag invalidation. Redux may also hold
small ephemeral application state when justified, but it must not duplicate
RxDB collections or secure tokens.

### RxDB

RxDB is reserved for persistent offline reference collections: languages,
genders, states, and cities. These datasets support offline reads and may later
participate in backend-controlled synchronization.

RxDB's production-ready React Native SQLite storage is an RxDB Premium feature.
The free trial adapter is capped at 500 non-deleted documents and cannot support
the required reference dataset. Step 2 therefore defines typed schemas and a
storage adapter boundary but does not install or pretend to configure a
production persistence engine. Select and license the official adapter before
database initialization is enabled.

### Secure storage

Access, refresh, and registration tokens belong only in
`react-native-keychain`. They must not be persisted in Redux, AsyncStorage, or
RxDB.

## Cold-start flow for Step 3

This flow is documented now but is not implemented in Step 2:

```text
App launch
→ read secure tokens
├── accessToken
│   → RTK Query GET /workers/me/onboarding
│   → route using nextRoute
├── registrationToken only
│   → ProfileCreationScreen
└── no tokens
    → LoginScreen

Expired accessToken
→ POST /auth/refresh
├── success: save rotated tokens and retry
└── failure: clear secure tokens and route to LoginScreen
```

See backend `docs/frontend-flow.md` section 4 before implementing this flow.

## Performance and native boundaries

Profile before optimizing. Follow current official React Native guidance for
[FlatList](https://reactnative.dev/docs/optimizing-flatlist-configuration),
[build speed](https://reactnative.dev/docs/build-speed),
[JavaScript loading](https://reactnative.dev/docs/optimizing-javascript-loading),
[profiling](https://reactnative.dev/docs/profiling), and
[timers](https://reactnative.dev/docs/timers).

For native work, use official
[Codegen](https://reactnative.dev/docs/the-new-architecture/what-is-codegen),
[Native Modules](https://reactnative.dev/docs/native-modules-intro),
[native package setup](https://reactnative.dev/docs/native-modules-setup),
[cross-platform C++](https://reactnative.dev/docs/the-new-architecture/pure-cxx-modules),
and
[Fabric component](https://reactnative.dev/docs/fabric-native-components-introduction)
guidance. Add native code only for an approved device capability.
