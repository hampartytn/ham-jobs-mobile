# Android physical-device run

## Result

The Step 2 placeholder app built, installed, and launched successfully on a
physical realme RMX3741 running Android 15 (`arm64-v8a`).

The device was authorized, but ADB reported an mDNS wireless-debugging ID
rather than a USB serial. The physical-device run is confirmed; the USB
transport itself was not independently confirmed.

## Environment

- Machine OS: Microsoft Windows NT 10.0.26200.0
- Node: 22.23.2
- npm: 10.9.8
- React Native: 0.87.0
- Java: Android Studio bundled OpenJDK 25.0.2
- Android SDK: `C:\Users\<user>\AppData\Local\Android\Sdk`
- Device: realme RMX3741, Android 15, `arm64-v8a`

Sanitized `adb devices -l` result:

```text
List of devices attached
<wireless-device-id> device product:RMX3741 model:RMX3741 device:RE58B6L1
```

Installed SDK components included platform tools 37.0.1, build tools 37.0.0,
Android platform 37.0, NDK 27.1.12297006, and CMake 3.22.1.

## Architecture confirmation

`android/gradle.properties` contains:

```properties
newArchEnabled=true
hermesEnabled=true
```

Runtime evidence:

- Logcat emitted `BridgelessReact` while creating the React instance, loading
  the JavaScript bundle, and starting the surface. Bridgeless mode confirms the
  New Architecture runtime.
- The debug APK contains `libhermesvm.so` and `libhermestooling.so`.
- `PlaceholderScreen` checks `globalThis.HermesInternal` and displays
  `Hermes enabled` when Hermes is active.

Neither New Architecture nor Hermes was disabled during troubleshooting.

## Commands that worked

From the repository root in PowerShell:

```powershell
nvm use 22
node -v
npm -v
npm install
adb devices -l
```

The terminal did not initially expose Java, so the Android Studio JDK and a
short Gradle cache path were set for the current command session only:

```powershell
$env:JAVA_HOME = 'C:\Program Files\Android\Android Studio\jbr'
$env:GRADLE_USER_HOME = 'C:\g'
$env:ENVFILE = '.env.example'
```

Build:

```powershell
cd android
.\gradlew.bat assembleDebug -PreactNativeArchitectures=arm64-v8a
cd ..
```

Run Metro in one terminal:

```powershell
npm start
```

Install and launch from another terminal:

```powershell
npx react-native run-android --deviceId "<device-id>" --active-arch-only --no-packager
```

The CLI now calls `--deviceId` deprecated; use `--device "<device-id>"` for
future runs.

Successful install and launch output:

```text
BUILD SUCCESSFUL
Performing Streamed Install
Success
Starting: Intent { ... cmp=com.hamparty.jobs/.MainActivity }
```

ADB then reported:

```text
topResumedActivity=ActivityRecord{... com.hamparty.jobs/.MainActivity ...}
```

No screenshot was saved; the install, foreground-activity, and Bridgeless
runtime log lines above provide the run evidence.

## Issues and fixes

1. Java was not available on `PATH`.
   - Used Android Studio's bundled JDK through a command-local `JAVA_HOME`.
   - No global environment variable was changed.

2. The first New Architecture C++ build exceeded Windows' 260-character path
   limit inside the temporary Gradle cache.
   - Used command-local `GRADLE_USER_HOME=C:\g`.
   - Limited the debug build to the connected device's `arm64-v8a` ABI.

3. NDK 27 received `ANDROID_STL=c++_shared` but did not consume it, leaving
   React Native codegen and `react-native-screens` targets without the C++
   runtime on Windows.
   - Added `-lc++_shared -latomic -lm` to the app CMake standard libraries in
     `android/app/build.gradle`.
   - Applied the same CMake standard-library override to the
     `react-native-screens` Android subproject in `android/build.gradle`.

4. `react-native-config` warned that `.env` was absent.
   - Used the committed `.env.example` for this placeholder-only debug run.
   - No backend connection or real environment data was introduced.

5. Starting `run-android` while Metro was already on port 8081 opened an
   interactive alternate-port prompt.
   - Re-ran with `--no-packager`; ADB reverse mapped `tcp:8081` successfully.

Gradle/AGP deprecation warnings and npm audit advisories remained non-blocking.
No iOS files, package identity, signing configuration, feature code, or release
configuration was changed.
