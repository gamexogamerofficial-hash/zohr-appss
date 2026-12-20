# Zohr Native App Build Kit (Windows `.EXE`, macOS `.DMG`, Android `.APK`)

Yeh folder **real standalone apps** banane ke liye ready hai — open karne par browser tabs ya address bar nahi aata, bilkul real desktop/mobile app ki tarah khulta hai!

## 3-Minute Setup (GitHub Actions — 100% Free!)
1. GitHub par ek nayi public repository banayein, e.g. **`zohr-apps`**.
2. Is folder (`zohr-apps/`) ki **saari files** (including `.github/workflows/build-apps.yml` aur `build/icon.png`) us repo mein upload karein.
3. GitHub repo mein **Releases → Draft a new release** → Tag **`v1.0.0`** banayein aur **`Publish release`** dabayein (ya **Actions → Build Zohr Apps → Run workflow**).
4. ~5–8 minute mein GitHub ke cloud computers khud compile kar denge:
   - **`Zohr-Setup.exe`** (Windows 10/11)
   - **`Zohr-macOS-arm64.dmg`** / **`Zohr-macOS-x64.dmg`** (macOS)
   - **`Zohr-Android.apk`** (Android)

## Live Website Se Connect Karne Ke Liye
Release links milte hi **`zohr/js/zohr-download.js`** ke top par `RELEASE_URLS` mein paste kar dein:
```js
const RELEASE_URLS = {
  windows: 'https://github.com/YOUR_USER/zohr-apps/releases/latest/download/Zohr-Setup.exe',
  macos:   'https://github.com/YOUR_USER/zohr-apps/releases/latest/download/Zohr-macOS-arm64.dmg',
  android: 'https://github.com/YOUR_USER/zohr-apps/releases/latest/download/Zohr-Android.apk'
};
```
Bas uske baad **`Download`** modal ke 3 buttons seedha real `.exe`, `.dmg`, aur `.apk` download shuru kar denge!

*Created By Saim Shahid*
