<div align="center">

# KitaWatch

**A cross-platform desktop anime streaming client with hosted metadata APIs, a local playback proxy, and automatic updates.**

[![Release](https://img.shields.io/github/v/release/F0xyN0xy/KitaWatch?style=for-the-badge)](https://github.com/F0xyN0xy/KitaWatch/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/F0xyN0xy/KitaWatch/total?style=for-the-badge)](https://github.com/F0xyN0xy/KitaWatch/releases)
[![Build](https://img.shields.io/github/actions/workflow/status/F0xyN0xy/KitaWatch/release.yml?style=for-the-badge&label=BUILD)](https://github.com/F0xyN0xy/KitaWatch/actions/workflows/release.yml)
[![License](https://img.shields.io/badge/PolyForm_NC-1.0-blue?style=for-the-badge)](./LICENSE.md)

[![Platform](https://img.shields.io/badge/Windows-0078D6?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/F0xyN0xy/KitaWatch/releases/latest)
[![Platform](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://github.com/F0xyN0xy/KitaWatch/releases/latest)
[![Tauri](https://img.shields.io/badge/Tauri_2-ffc131?style=for-the-badge&logo=tauri&logoColor=black)](https://v2.tauri.app)
![Auto Update](https://img.shields.io/badge/Updates-Auto-22c55e?style=for-the-badge)

[![Top Language](https://img.shields.io/github/languages/top/F0xyN0xy/KitaWatch?style=for-the-badge)](https://github.com/F0xyN0xy/KitaWatch)
[![Languages](https://img.shields.io/github/languages/count/F0xyN0xy/KitaWatch?style=for-the-badge)](https://github.com/F0xyN0xy/KitaWatch)
[![Code Size](https://img.shields.io/github/languages/code-size/F0xyN0xy/KitaWatch?style=for-the-badge)](https://github.com/F0xyN0xy/KitaWatch)
[![Repo Size](https://img.shields.io/github/repo-size/F0xyN0xy/KitaWatch?style=for-the-badge)](https://github.com/F0xyN0xy/KitaWatch)
[![Last Commit](https://img.shields.io/github/last-commit/F0xyN0xy/KitaWatch?style=for-the-badge)](https://github.com/F0xyN0xy/KitaWatch/commits)
[![Commit Activity](https://img.shields.io/github/commit-activity/m/F0xyN0xy/KitaWatch?style=for-the-badge)](https://github.com/F0xyN0xy/KitaWatch/commits)

[![Stars](https://img.shields.io/github/stars/F0xyN0xy/KitaWatch?style=for-the-badge&logo=github)](https://github.com/F0xyN0xy/KitaWatch/stargazers)
[![Forks](https://img.shields.io/github/forks/F0xyN0xy/KitaWatch?style=for-the-badge&logo=github)](https://github.com/F0xyN0xy/KitaWatch/forks)
[![Issues](https://img.shields.io/github/issues/F0xyN0xy/KitaWatch?style=for-the-badge&logo=github)](https://github.com/F0xyN0xy/KitaWatch/issues)
[![Contributors](https://img.shields.io/github/contributors/F0xyN0xy/KitaWatch?style=for-the-badge&logo=github)](https://github.com/F0xyN0xy/KitaWatch/graphs/contributors)

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind_v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org)
[![Python](https://img.shields.io/badge/Python_3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org)
[![Node](https://img.shields.io/badge/Node-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)

</div>

---

> **KitaWatch does not host any content.** It is a client for third-party
> sources; all content is provided by external services. Metadata comes from
> the public [AniList](https://anilist.co) API.

## Install

Download the latest installer from
[**Releases**](https://github.com/F0xyN0xy/KitaWatch/releases/latest):

| Platform | Package |
|---|---|
| Windows | `KitaWatch_*_x64-setup.exe` (or `.msi`) |
| Linux | `.deb`, `.rpm`, or `.AppImage` |

Everything needed for the desktop runtime is bundled — **no Python, Node, or configuration needed**. The app starts its local playback proxy and currently retained compatibility sidecars on first launch. Metadata and provider requests also use hosted KitaWatch services, so an internet connection is required.

**Updates are automatic**: the app checks GitHub Releases on launch and offers
one-click, cryptographically signed updates.

## Features

- Spotlight hero, trending / popular / recently-aired rows
- Instant search with live autocomplete (AniList-direct)
- Episode grids from official AniList data — always complete
- HLS player (HLS.js + ArtPlayer): server selector, auto-failover on stream
  errors, **skip intro/outro** (AniSkip), keyboard shortcuts, autoplay-next,
  subtitles (VTT/SRT), PiP, screenshots
- Resolver chain: Kuhi → Anivexa → AniKage → Consumet → animepahe →
  optional torrent fallback (Nyaa magnets via WebTorrent)
- "Provider availability" probe — see which backends carry any anime
- **"Because you watched…"** recommendations row
- Continue Watching, My List, watch history
- AniList OAuth: favorites sync both ways (you always log in with your own account)
- Virtualized browse grid, genre filtering, dark cinematic UI

## Architecture

```
React 19 + TypeScript + Vite + Tailwind v4
        │
        ├─► Hosted KitaWatch API       catalogue · metadata · extraction
        ├─► Hosted Anivexa API         15-provider episode and stream lookup
        └─► Local playback proxy      CORS relay · referer handling · HLS rewriting
```

The frontend uses the hosted KitaWatch API for catalogue and extraction requests
and the separately hosted Anivexa service for Anivexa provider requests. The
local playback proxy remains part of desktop playback for CORS, referer handling,
and HLS playlist/segment forwarding.

The desktop app still builds and starts local Kuhi and Anivexa compatibility
sidecars, in addition to the playback proxy. They are retained in the current
bundle and startup lifecycle; this release does **not** remove those processes.
Their eventual removal needs a separate migration and runtime verification.

The Kuhi source is fetched into the git-ignored `api/anime-api/` directory by
`npm run setup:api`; tracked Anivexa sources live in `api/anivexa/`, and the
playback proxy source lives in `proxy/`. Shell: Tauri v2 (Rust). Updates:
minisign-signed.

## Building from source

Prerequisites: Node 18+, Rust toolchain, Python **3.12+**.

```bash
npm install
npm run tauri dev          # development (spawns sidecars from api/ sources)
```

Release builds bundle the sidecars as windowless onefile binaries:

```bash
npm run build:sidecars     # PyInstaller + @yao-pkg/pkg -> src-tauri/binaries
npm run tauri build        # installers -> src-tauri/target/release/bundle/
```

Shipping a release:

```bash
npm run release:tag -- X.Y.Z   # bump, commit, tag, push -> CI builds + signs + publishes
```

### Android (experimental)

The Android build embeds Python (Chaquopy) and runs the Kuhi API in-process on
`127.0.0.1:8000` instead of spawning sidecars; the desktop and Linux/Windows
builds are unaffected. arm64-v8a only — `curl_cffi` ships no other Android
wheels and Python 3.12+ is 64-bit only.

Prerequisites: Android SDK + NDK, JDK 17+, Rust Android target, and
`npm run setup:api` (the build copies `api/anime-api/` into the Python source
set). The project lives in `src-tauri/gen/android` and is committed, so
`tauri android init` is only needed to regenerate it from scratch.

```bash
npm run tauri android build --debug --target aarch64
adb install src-tauri\gen\android\app\build\outputs\apk\arm64\debug\app-arm64-debug.apk
```

On Windows the Tauri CLI symlinks the Rust library into `jniLibs`, which needs
Developer Mode (or an elevated shell). Without it, build the library yourself
and drive Gradle directly:

```powershell
Set-Location src-tauri
cargo build --target aarch64-linux-android --features tauri/custom-protocol
Copy-Item target\aarch64-linux-android\debug\libkitawatch_lib.so `
    gen\android\app\src\main\jniLibs\arm64-v8a\
Set-Location gen\android
.\gradlew.bat :app:assembleArm64Debug -x rustBuildArm64Debug
```

`--features tauri/custom-protocol` is what the Tauri CLI passes for every
non-dev build: without it `tauri-build` reports `dev` and the embedded
WebView loads `devUrl` (`http://localhost:1420`) instead of the bundled
`dist/` assets — the app then shows a network error page. Run
`npm run build` first (or at least whenever `src/` changed): the frontend is
compiled into `libkitawatch_lib.so`, not into the APK's `assets/`.

## Supabase guest accounts and CAPTCHA

The leaderboard can create a private anonymous Supabase account for a device that
does not already have a KitaWatch session. New guest-account creation is protected
with hCaptcha; existing sessions do not need to solve a challenge again.

To configure it:

1. Create an hCaptcha site and copy its **Sitekey** and **Secret key**.
2. In Supabase, enable anonymous sign-ins under Authentication sign-in providers.
3. In Supabase, open **Authentication → Bot and Abuse Protection**, enable CAPTCHA,
   choose **hCaptcha**, and enter the hCaptcha **Secret key**.
4. Put the public Sitekey in the local build environment as
   `VITE_HCAPTCHA_SITE_KEY=your_sitekey`.
5. For local builds, put the Sitekey in the root `.env` file. For GitHub release builds, add a repository Actions variable named `VITE_HCAPTCHA_SITE_KEY` under **Settings → Secrets and variables → Actions → Variables**. Build KitaWatch again so Vite embeds the public Sitekey in the app.

The hCaptcha Sitekey is public and may be included in the desktop build. The hCaptcha
Secret key must stay in Supabase's dashboard; never add it to `.env`, frontend
code, or GitHub. Keep hCaptcha domain allowlisting disabled initially unless the
Tauri app's WebView origin and the website host are both correctly allowlisted.

If `VITE_HCAPTCHA_SITE_KEY` is missing, the leaderboard explains that CAPTCHA
is not configured instead of repeatedly attempting an anonymous sign-in.

## Contributing

Issues and pull requests are welcome — see [LICENSE.md](./LICENSE.md)
(free to use, modify, and contribute; commercial use is not permitted).

## Legal

KitaWatch is a client application. It does not host, store, or distribute
video content. You are responsible for complying with the laws of your
jurisdiction. Full disclaimer in-app (Settings → About / Terms / DMCA).

## Acknowledgements

- [Kuhi API](https://github.com/aryaniiil/kuhi-anime-api) — extraction backend
- [Anivexa-API](https://github.com/walterwhite-69/Anivexa-API) — provider aggregator
- [AniList](https://anilist.co) — metadata & OAuth
- [AniKage](https://anikage.cc) — provider API
- [AniSkip](https://aniskip.com) — intro/outro timestamps
- [Consumet](https://github.com/consumet/consumet-api) — optional fallback
