# HAM Jobs — libraries vs native

Short decision sheet. Nothing installed yet. React / React Native / lint / test tools are defaults — not listed.

---

## 1. What we already have

| Need | Package | Use for |
| --- | --- | --- |
| Secure storage | `react-native-keychain` | access / refresh / registration tokens only |
| Offline reference data | `rxdb` + `rxjs` | languages, genders, states, cities (not started yet — needs paid SQLite license) |
| Env / API URL | `react-native-config` | `.env` base URL |
| Navigation | React Navigation native-stack + `react-native-screens` | screen flow |
| Safe area | `react-native-safe-area-context` | notches / Android edge-to-edge |
| Server state | Redux Toolkit + RTK Query | API cache, loading, errors |

Do not remove any of these.

---

## 2. What we need (feature → decision)

| Feature | Decision |
| --- | --- |
| Secure storage | **Have it.** Keychain. Never MMKV / AsyncStorage / RxDB for tokens. |
| Offline-first lists | **Have RxDB.** License Premium SQLite before turning it on. |
| Fast local storage | **Install later.** MMKV for UI language / small flags only. |
| Config | **Have it.** `react-native-config`. |
| Icons | **Install later.** SVG + Lucide. |
| Animations | **Install later.** Reanimated 4 (needs Worklets + Gesture Handler). |
| Dropdowns (state / city / gender) | **Native.** `Modal` + list. No bottom-sheet library. |
| Keyboard | **Native first.** Android already `adjustResize`. Use `KeyboardAvoidingView`. |
| Mobile number | **Native.** Manual 10-digit entry + Android number picker (no SMS/phone permission). |
| OTP | **Native.** Autofill (`sms-otp` / `oneTimeCode`). |
| Forms | **Native.** Our `model/` validators. No form library until forms get large. |
| i18n / language | **Install later.** `i18next` + language screen (தமிழ் / हिन्दी / English). |
| Splash | **Native first.** iOS LaunchScreen + Android 12 splash. Library only if white flash remains. |
| Date of birth | **Install with profile.** System date picker. |
| Profile photo | **Install with photo screen.** System image picker. |
| Home tabs | **Install with Home.** React Navigation bottom tabs. |
| Member card QR | **Install with card.** SVG QR (needs `react-native-svg`). |

---

## 3. What we need to install

Only when that screen starts. Not now.

**With first real UI**

- `react-native-svg`
- `lucide-react-native`
- `react-native-reanimated` + `react-native-worklets`
- `react-native-gesture-handler`
- `i18next` + `react-i18next`
- `react-native-mmkv` + `react-native-nitro-modules`

**With that screen**

- Profile DOB → `@react-native-community/datetimepicker`
- Profile photo → `react-native-image-picker`
- Home → `@react-navigation/bottom-tabs`
- Member card → `react-native-qrcode-svg`
- Offline DB on → RxDB Premium SQLite (paid license)

---

## 4. What we do not need

- Vector icon fonts
- Moti / Lottie / Skia
- Bottom-sheet library (`@gorhom/bottom-sheet`)
- Keyboard library (until native fails on real phones)
- BootSplash (until native splash is not enough)
- `react-hook-form` / Zod
- AsyncStorage / encrypted-storage / Redux Persist
- NetInfo
- Phone/SMS npm kits (`READ_PHONE_STATE`, `READ_SMS`)
- libphonenumber / country picker (India only, +91 fixed)
- Expo, Flipper, maps, Vision Camera, Firebase (until push is approved)
- Extra intro/onboarding kits

---

## 5. What native code covers (no library)

- **Keyboard** — `adjustResize` + `KeyboardAvoidingView`
- **Splash** — iOS storyboard + Android 12 splash theme
- **Dropdowns** — `Modal` + `FlatList`
- **Forms / validation** — `TextInput` + `features/*/model`
- **OTP autofill** — `autoComplete="sms-otp"` and `textContentType="oneTimeCode"`
- **Mobile number** — numeric keyboard, +91 prefix, 10 digits (`6–9…`)
- **Android “pick my number”** — Google Phone Number Hint (Credential Manager). No permission. User can dismiss. Small app native module later — not a fat npm package.
- **iOS phone number** — cannot be read from the SIM. Manual entry only. Same screen as Android.
- **Offline error** — our `NETWORK_ERROR` from `fetch`
- **Share / vibrate / app state / platform** — built-in RN APIs
- **Deep links** — React Navigation + Android/iOS manifest
- **Fonts (Hindi / Tamil)** — link `.ttf` files, no font package

---

## 6. Mobile number + OTP (simple)

1. User types 10 digits. Show **+91** (not sent to API).
2. Android only: optional “Use this device number” → Google Hint sheet → user **selects** a number.
3. Never ask Phone or SMS permission.
4. OTP: 6 digits, numeric keyboard, system autofill.
5. Resend timer + retry on network error.
6. iOS: type the number. Apple does not allow reading it from the phone.

---

## 7. App flow (keep it short)

```text
Language (first time only)
→ Mobile number → OTP
→ New user: Profile → Join HAM → Home
→ Returning user with tokens: skip to onboarding route → Home
```

- No extra intro carousels. Join HAM is the product pitch.
- Work / photo / Aadhaar = Home badges later, not extra gates.
- Follow backend `nextRoute`. Do not invent extra screens.

---

## 8. One-line summary

**Keep** what we have (Keychain, Config, Navigation, RTK Query, RxDB).

**Install later:** SVG, Lucide, Reanimated, Gesture Handler, i18next, MMKV.

**Native:** keyboard, splash, dropdowns, forms, OTP autofill, phone entry.

**Never:** SMS/phone permission libraries, icon fonts, second token storage, extra onboarding kits.
