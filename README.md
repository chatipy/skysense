<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/d8938175-90fa-4c07-8a0b-6f3cff449313

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Android

This project now includes a Capacitor Android wrapper with app ID `com.bdvets.weather`.

1. Build and sync the web app into the Android project:
   `npm run android:sync`
2. Open the native Android project in Android Studio:
   `npm run android:open`

The generated native project lives in the `android` folder.

Release signing files are loaded from `%USERPROFILE%\.chatipy\skysense-android-signing` by default.
You can override that location with the `SKYSENSE_SIGNING_DIR` environment variable.

## Play Console Release Checklist

1. Confirm the application ID is `com.bdvets.weather` and the release version is `versionCode 3` with `versionName 1.0.1`.
2. Build fresh release artifacts with `cd android`, then `./gradlew assembleRelease` and `./gradlew bundleRelease`.
3. Verify the signing certificate fingerprints before upload and keep the keystore backup outside the repository.
4. Upload the `.aab` from `android/app/build/outputs/bundle/release/` to Play Console.
5. Keep the `.apk` from `android/app/build/outputs/apk/release/` for local installation and QA only.
6. Prepare the Play listing assets: app name, short description, full description, privacy policy URL, screenshots, and feature graphic.
7. Complete Play Console forms for app content, data safety, ads disclosure, target audience, and permissions.
8. Test the release build on at least one physical device before submitting the production rollout.
