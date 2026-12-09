# GlassTab

**A calm, TV-style new tab page with a clock behind the mountains, 3D wallpaper engine, widgets, notes, and a dock of your own apps.**

## Features

### Home Screen & Clock
- Large clock tucked **behind** hills, trees, and mountains, with the date and optional weather above it
- Four built-in anime wallpapers sourced from Unsplash (**Midnight Street**, **Train Crossing**, **Lantern Alley**, and **Shadow Blade**), each with its own clock position and fade
- Clock colours automatically sampled from your wallpaper, plus Default, Dark, White, and a custom colour picker
- Adjustable clock size, font weight, fade, height, small top-bar clock, and 12/24-hour time
- Automatic light/dark text contrast based on wallpaper brightness
- Night mode that dims the scene for late evenings
- Wallpaper blur slider

### 3D Wallpaper Engine
- Turn any photo into a depth-layered wallpaper with the clock tucked behind the foreground subject
- Runs completely on-device using ONNX Runtime Web + Depth Anything V2 Small (optional ~27 MB download, cached locally)
- Adjust depth threshold, edge softness, clock height, fade, and colour, or touch up the foreground mask by hand with Add/Erase brushes

### Apps & Search
- Dock of your own apps: paste a link and the name and icon are resolved automatically
- Switch between **Bar** and **Drawer** dock styles, customize **Icon style** (`Brand glow`, `Frosted glass`, `Neon ring`, `Monochrome`, `Classic`) and **Icon shape** (`Rounded`, `Squircle`, `Circle`, `Sharp`), drag to reorder, and navigate with the keyboard
- Unified search bar for your apps and the web, supporting Google, Claude, ChatGPT, Gemini (with auto-prefill), Perplexity, YouTube, DuckDuckGo, Bing, Yahoo, Brave Search, Wikipedia, Google Maps, Amazon, GitHub, and Reddit
- Start typing anywhere on the page (or press `/`) to search

### Modes
- **Chill** and **Work** modes (plus up to 5 total modes), each with its own apps, wallpaper, clock, and widgets
- Optional **Separate setups** mode so each mode keeps its own dock, weather, and night mode settings

### Widgets & Notes
- Floating, draggable, resizable widgets with snap-to-grid or free placement and per-widget settings:
  - To-do list, Notes, Sticky note, Pomodoro timer, World clock, Weather, Calendar, Events (ICS), App folder
  - Gmail accounts (shows signed-in browser accounts with one-click inbox links)
  - GitHub contributions, GitLab, Jira, and Pinterest
- Hover any widget for quick **⚙ Size & design** controls and a **bottom-right resize grip**, or customize global **Widget size**, **Design** (`Auto`, `Glass`, `Crew`, `Frosted`, `Dark`, `Outline`, `Clear`), **Corner roundness**, **Glass blur**, and per-widget **Accent colour** in **Settings → Widgets**
- Built-in Notes overlay (`index.html#notes`) with starred notes pinned to the top
- **Keep watching** row to resume Prime Video, Netflix, and JioHotstar directly where you left off

### Design & Mouse Pointer
- Three design styles: **Crew** (portfolio-inspired kinetic glass & accent highlights), **Glass** (classic translucent frosted glass), and **Studio** (minimal dark editorial glass)
- Custom mouse pointers: **Portfolio** (coloured arrow pointer with optional `You` tag & click ripples), **Pill** (dot pointer that morphs into an action pill on cards), or **System**
- Figma-style **“You” hover selection box** showing element labels and live `W×H` dimensions on hover
- Signature CREW colour swatches, wallpaper-matched accent mode, or custom colour picker

### Backup
- Export and import your apps, modes, widgets, notes, and settings as JSON (compatible with BetterTab backups)

## Install (Load unpacked)

1. Open `chrome://extensions` (or `brave://extensions` / `edge://extensions`)
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked** and select this folder (`glasstab-main`)
4. Open a new tab and choose **Keep it** if prompted

## Keyboard Shortcuts

| Key | What it does |
| --- | --- |
| `/` or start typing | Search apps and the web |
| `Enter` | Open the top matching app or search |
| `Shift` + `Enter` | Search the web directly |
| `←` `→` | Move between apps in the dock |
| `↑` | Open the app drawer (Drawer style) |
| `Esc` | Close the drawer, menus, dialogs, or Notes |
| `⌘/Ctrl` + `N` | New note (in Notes) |
| `⌘/Ctrl` + `D` | Star the note (in Notes) |

## Privacy

- No analytics, no tracking, and no backend server.
- Settings, apps, notes, widgets, watch history, and custom wallpapers are stored locally in `chrome.storage.local` / IndexedDB / Cache Storage.
- External network requests are made only for features you use (weather via Open-Meteo, app icons, the optional 3D depth model from Hugging Face, and widget services you connect).

## Project Structure

```
glasstab-main/
├── manifest.json        # Chrome Extension Manifest V3
├── index.html           # New Tab page
├── styles.css           # Styles for the New Tab page
├── engine.html/.css     # 3D Wallpaper Engine UI
├── js/                  # Modular vanilla ES modules & content scripts
├── icons/               # Extension icons
├── assets/              # Built-in wallpapers, masks, and fonts
└── vendor/ort/          # ONNX Runtime Web WASM runtime
```

## License

MIT
