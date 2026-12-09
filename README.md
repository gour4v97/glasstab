<p align="center">
  <img src="icons/icon128.png" width="96" height="96" alt="GlassTab logo">
</p>

<h1 align="center">GlassTab</h1>

<p align="center">
  <b>A calm, TV-style New Tab extension for Chrome &amp; Brave — anime wallpapers, 3D depth clock, interactive widgets, custom mouse pointers, styled app dock, and built-in Notes.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-2f4bff?logo=googlechrome&logoColor=white" alt="Chrome Manifest V3">
  <img src="https://img.shields.io/badge/Vanilla-HTML%20%2F%20CSS%20%2F%20JS-00b884" alt="Vanilla HTML CSS JS">
  <img src="https://img.shields.io/badge/Privacy-Local--First-9ad600" alt="Local First">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-ff5fc8" alt="MIT License"></a>
</p>

<p align="center">
  <img src="assets/screenshot-home.png" width="840" alt="GlassTab Home Screen with Midnight Street anime wallpaper, Crew design, Portfolio pointer, and Figma-style hover selection box">
</p>

---

## GlassTab in Use

### 1. Chill Mode, Anime Wallpapers & Portfolio Pointer
Open a new tab to a calm full-screen scene with an **Oswald** variable-weight clock, unified app + web search pill, and a bottom dock with brand-tinted icons. Hovering interactive elements activates the **Portfolio arrow cursor** (`You` badge + click ripples) and a **Figma-style selection box** with live `W×H` dimension readouts.

<p align="center">
  <img src="assets/screenshot-home.png" width="780" alt="GlassTab home screen showing YouTube hover selection box and Portfolio pointer">
</p>

### 2. Customizable Widgets (Size, Design & Accent)
Add floating **Pomodoro**, **To-do**, **Sticky note**, **World clock**, **Weather**, **Calendar**, **Events (ICS)**, **App folder**, **Gmail accounts**, **GitHub**, **GitLab**, **Jira**, and **Pinterest** widgets. Hover any widget for its **`⚙` Size & Design** menu and **bottom-right resize grip**, or scale all widgets globally in **Settings → Widgets**.

<p align="center">
  <img src="assets/screenshot-widgets.png" width="780" alt="GlassTab Pomodoro and To-do widgets with Size, Design, and CREW Accent customization menu">
</p>

### 3. Work Mode, Icon Styles & Design Settings
Switch between **Chill** and **Work** modes (up to 5 total modes, each with its own wallpaper, apps, and widgets). Customize **Design & Pointer** (`Crew`, `Glass`, `Studio`, CREW colour palette) and **App bar** icon styles (`Brand glow`, `Frosted glass`, `Neon ring`, `Monochrome`, `Classic`) and shapes (`Rounded`, `Squircle`, `Circle`, `Sharp`).

<p align="center">
  <img src="assets/screenshot-settings.png" width="780" alt="GlassTab Work mode with Shadow Blade wallpaper, Neon ring squircle icons, and Settings drawer">
</p>

### 4. Built-in Notes App
Click **Notes** in the dock (or visit `index.html#notes`) for a fast local-first notes overlay with **Starred** notes pinned at the top and keyboard shortcuts for creating and starring notes.

<p align="center">
  <img src="assets/screenshot-notes.png" width="780" alt="GlassTab built-in Notes overlay with starred note pinned to the top">
</p>

---

## Features

### Home Screen, Clock & 3D Wallpaper Engine
- **Built-in anime wallpapers** sourced from Unsplash (**Midnight Street**, **Shadow Blade**, **Train Crossing**, and **Lantern Alley**) with automatic brightness contrast and wallpaper-sampled clock colours.
- **Clock customization**: 12/24-hour time, size (`50%`–`150%`), font weight (`200`–`700`), vertical position, bottom fade, wallpaper blur, night mode, and top-bar mini clock.
- **On-device 3D Wallpaper Engine** (`engine.html`): optional ~27 MB **Depth Anything V2 Small** ONNX model running locally via ONNX Runtime Web so you can tuck the clock behind foreground subjects in your own photos, with depth threshold, edge softness, and manual Add/Erase touch-up brushes.

### Design, Mouse Pointer & App Dock
- **Design presets**: **Crew** (kinetic glass & vibrant CREW accent highlights), **Glass** (classic translucent frosted glass), and **Studio** (minimal dark editorial glass).
- **Mouse pointers**: **Portfolio** (coloured arrow with optional `You` tag & click ripple), **Pill** (dot cursor morphing into an action pill on cards), or **System**, plus an optional **Figma-style “You” hover selection box** and 6 CREW palette colours (`#ff4d2e`, `#2f4bff`, `#9ad600`, `#ff5fc8`, `#ffb800`, `#00b884`), wallpaper-match, or custom colour picker.
- **App dock & folders**: **Bar** or **Drawer** layouts, drag-to-reorder, automatic site name & icon resolution, **5 icon styles** (`Brand glow`, `Frosted glass`, `Neon ring`, `Monochrome`, `Classic`), and **4 icon shapes** (`Rounded`, `Squircle`, `Circle`, `Sharp`).

### Search, Keep Watching & Widgets
- **Unified search**: start typing anywhere or press `/` to jump straight to an app or search with Google, Claude, ChatGPT, Gemini (with automatic prompt prefill via `js/gemini-prefill.js`), Perplexity, YouTube, DuckDuckGo, Bing, Brave Search, Wikipedia, GitHub, and more.
- **Keep watching**: automatically tracks watch progress locally in your browser on **Prime Video**, **Netflix**, and **JioHotstar** so you can resume right from the New Tab page.
- **Widget layer**: snap to an adaptive grid or move freely; resize via presets (`2×2`, `2×4`, `4×2`, `4×4`) or the bottom-right corner grip; adjust global **Widget size** (`75%`–`135%`), **Design** (`Auto`, `Glass`, `Crew`, `Frosted`, `Dark`, `Outline`, `Clear`), **Corner roundness**, **Glass blur**, and per-widget **Accent** colours.
- **JSON Backup**: export and import your apps, modes, widgets, notes, and settings from **Settings → Backup**.

---

## Install (Load Unpacked)

1. Clone or download this repository (`glasstab`).
2. Open `chrome://extensions` (or `brave://extensions` / `edge://extensions`).
3. Turn on **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the `glasstab` folder containing `manifest.json`.
5. Open a new tab and choose **Keep it** when prompted.

> **Updating:** Pull the latest changes (`git pull`) and click **↻ Reload** on the GlassTab card in `chrome://extensions`. Your settings, apps, widgets, and notes stay preserved in browser storage.

---

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `/` or start typing | Focus search and filter apps + web |
| `Enter` | Open top matching app (or search the web) |
| `Shift` + `Enter` | Search the web directly |
| `←` `→` | Navigate between dock apps |
| `↑` | Open the app drawer (in Drawer style) |
| `Esc` | Close drawer, menus, dialogs, or Notes |
| `⌘/Ctrl` + `N` | Create a new note (inside Notes) |
| `⌘/Ctrl` + `D` | Star / unstar the active note (inside Notes) |

---

## Privacy & Permissions

GlassTab has **no backend**, **no analytics**, and **no telemetry**. All settings, apps, notes, widgets, watch progress, and custom wallpapers live locally in `chrome.storage.local`, IndexedDB, and Cache Storage.

| Permission | Purpose |
| --- | --- |
| `storage`, `unlimitedStorage` | Save settings, notes, widgets, watch progress, and custom wallpapers locally |
| `favicon` | Display local browser favicons for your apps |
| `geolocation` | Optional local weather (only if you choose *Use my location*; city search requires no permission) |
| `identity` | Optional Pinterest OAuth sign-in for the Pinterest widget |
| `<all_urls>` | Resolve site app icons, read Keep Watching progress on streaming tabs, and prefill Gemini prompts |

---

## Project Structure

```text
glasstab/
├── manifest.json          # Chrome Extension Manifest V3
├── index.html             # New Tab page
├── styles.css             # Core styles, themes, icon & pointer styles
├── engine.html / .css     # 3D Wallpaper Engine UI
├── js/
│   ├── app.js             # Boot, modes, dock, wallpapers, clock, settings
│   ├── cursor.js          # Portfolio pointer, click ripples & Figma hover box
│   ├── widgets*.js        # Grid/free widget layer, resize grip & widgets
│   ├── icons.js           # Icon lookup pipeline & brand colour map
│   ├── notes.js           # Built-in Notes overlay
│   ├── search.js          # App + web search bar
│   ├── engine.js          # On-device 3D depth segmentation engine
│   ├── watch-*.js         # Keep Watching content scripts
│   └── gemini-prefill.js  # Gemini prompt prefill content script
├── icons/                 # Extension icons
├── assets/                # Anime wallpapers, local fonts & README screenshots
└── vendor/ort/            # ONNX Runtime Web WASM runtime
```

## License

[MIT](LICENSE)
