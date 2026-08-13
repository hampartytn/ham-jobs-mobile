# Native build and release notes

Step 2 documents and prepares release settings; it does not produce or publish
an APK, AAB, or iOS archive.

## Versioning

Android versions are configured in `android/app/build.gradle`:

```text
versionCode 1
versionName "1.0"
```

Increment `versionCode` for every Play Store upload. Use a user-facing semantic
release value for `versionName`.

iOS versions are configured in the Xcode target:

- `CURRENT_PROJECT_VERSION` — incrementing build number
- `MARKETING_VERSION` — user-facing release version
- Bundle identifier — `com.hamparty.jobs`

Keep Android and iOS user-facing versions aligned for a coordinated release.

## Android signing

The debug keystore remains for local debug builds only. Release builds read
these Gradle properties when all are supplied:

```properties
HAM_UPLOAD_STORE_FILE=C:/secure/path/ham-jobs-upload.keystore
HAM_UPLOAD_STORE_PASSWORD=<secret>
HAM_UPLOAD_KEY_ALIAS=<alias>
HAM_UPLOAD_KEY_PASSWORD=<secret>
```

Put them in the developer's global `~/.gradle/gradle.properties` or inject them
through protected CI secrets. Never add the keystore or values to this
repository. Without all four values, release output remains unsigned.

## Android artifacts

From `android/` on Windows:

```powershell
.\gradlew.bat bundleRelease
.\gradlew.bat assembleRelease
```

On macOS or Linux:

```sh
./gradlew bundleRelease
./gradlew assembleRelease
```

- AAB: `android/app/build/outputs/bundle/release/app-release.aab`
- APK: `android/app/build/outputs/apk/release/app-release.apk`

Use AAB for Play Store delivery. APK is useful for controlled direct testing.
Run the relevant debug and release checks before signing or uploading.

## R8 and Hermes

`android/app/proguard-rules.pro` contains the project placeholder for future
library-specific keep rules. React Native's Gradle plugin packages Hermes and
provides its required defaults. Do not add broad `-keep` rules without a
verified release-only failure because they reduce shrinking effectiveness.

Release minification is currently disabled. Enable
`enableProguardInReleaseBuilds` only after testing a minified build and recording
any required narrow keep rules.

## iOS archive

iOS archives require macOS, Xcode, an Apple Developer team, and valid signing
profiles.

1. Install JavaScript and CocoaPods dependencies.
2. Open `ios/HamJobsMobile.xcworkspace` in Xcode.
3. Select the `HamJobsMobile` target.
4. Confirm bundle identifier `com.hamparty.jobs`, version, build number, team,
   and Release signing.
5. Choose **Any iOS Device (arm64)** or a registered device.
6. Select **Product → Archive**.
7. Validate and distribute from Xcode Organizer using the approved App Store
   Connect workflow.

Signing certificates, provisioning profiles, exported archives, and
App Store Connect credentials must remain outside Git.
