# HAM Jobs

React Native mobile app for Indian migrant workers who use HAM to find work,
complete onboarding, and join the party platform.

## Step 2 status

This repository contains the mobile foundation: persistent engineering rules,
provider and navigation shells, a shared HTTP boundary, RTK Query store wiring,
RxDB reference schemas, secure-token storage, and shared theme primitives. It
still has no authentication, onboarding, live API requests, or production UI.

Read `.cursor/rules/ham-jobs-mobile.mdc`, `AGENTS.md`, and
`docs/ARCHITECTURE.md` before changing code.

## Prerequisites

- Node.js 22 and npm 10+
- nvm or nvm-windows
- Android Studio with the Android SDK and an emulator or connected device
- Xcode on macOS for iOS builds
- Ruby Bundler and CocoaPods for the default iOS dependency workflow

Verify the JavaScript toolchain:

```sh
nvm use 22
node -v
npm -v
```

## Install

```sh
npm install
copy .env.example .env
```

Use `cp .env.example .env` on macOS or Linux. Select the documented local API
URL for the target device. Step 2 does not make a network request.

For the first iOS install, on macOS:

```sh
cd ios
bundle install
bundle exec pod install
cd ..
```

## Run

Start Metro in one terminal:

```sh
npm start
```

Run Android in another terminal:

```sh
npm run android
```

Run iOS on macOS:

```sh
npm run ios
```

## Quality checks

```sh
npm run format
npm run typecheck
npm run lint
npm test
```

## Runtime architecture

- React Native 0.87 uses the New Architecture by default.
- Android explicitly sets `newArchEnabled=true` in
  `android/gradle.properties`.
- Fabric is enabled through the generated `DefaultReactActivityDelegate`.
- TurboModules are always enabled in React Native 0.87.
- Hermes is React Native's default JavaScript engine. Android explicitly sets
  `hermesEnabled=true` in `android/gradle.properties`; iOS uses the generated
  React Native Podfile defaults.
- The placeholder reports whether `HermesInternal` is present at runtime.
- React Navigation provides a one-screen native-stack shell.
- RTK Query owns future server state; all transport delegates to the shared
  HTTP client.
- RxDB schemas reserve offline reference data. Persistent React Native storage
  is deferred until an RxDB Premium SQLite license is approved.
- `react-native-keychain` is the only token persistence boundary.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for boundaries and data flow.

## Debugging

Use the React Native DevTools bundled for Hermes:

1. Start Metro with `npm start`.
2. Open the running debug app.
3. Press `j` in the Metro terminal to open DevTools.

Use its Console, Sources, Components, Network, and Profiler panels for
JavaScript and React concerns. Redux DevTools support is enabled by the store in
development builds. Use Android Studio and Xcode for native debugging.

Flipper is not configured because native Flipper integration was removed from
modern React Native templates.

## Release configuration

See [docs/BUILD.md](docs/BUILD.md) for Android versioning, unsigned and signed
APK/AAB configuration, R8/Hermes notes, and the iOS archive workflow. No release
artifact is produced in Step 2.

## Future local API addresses

These addresses are documentation only. Step 2 performs no network requests.

| Run target                        | Development API base URL             |
| --------------------------------- | ------------------------------------ |
| Android emulator                  | `http://10.0.2.2:3000/api`           |
| iOS simulator on the API Mac      | `http://localhost:3000/api`          |
| Physical device on the same Wi-Fi | `http://<developer-lan-ip>:3000/api` |

Backend authentication is mobile OTP only; there is no password flow. The
future frontend flow is documented in
[`../ham-backend-api/docs/frontend-flow.md`](../ham-backend-api/docs/frontend-flow.md).
