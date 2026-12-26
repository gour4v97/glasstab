# GlassTab

A New Tab extension for Chrome and Brave: anime wallpapers, a big clock, widgets, notes, and a dock of your own apps. Everything is stored locally in the browser — no backend, no analytics.

![GlassTab home screen](assets/screenshot-home.png)

## What it does

- Up to 5 modes (Chill, Work, …), each with its own wallpaper, apps and widgets. Built-in wallpapers, or use your own photos.
- Widgets on a grid: to-do, Pomodoro, sticky notes, world clock, weather, calendar, Gmail accounts, GitHub, GitLab, Jira, Pinterest and more. Resize them from the corner grip or the gear menu.
- Search apps and the web from one pill — start typing, or press `/`. Engines include Google, Claude, ChatGPT, Gemini (prompt prefilled), YouTube, GitHub and others.
- Keep watching: tracks progress on Prime Video, Netflix and JioHotstar locally, so you can resume from the new tab page.
- Bookmarks button in the top-right corner: your bookmarks bar and folders, with search.
- Built-in Notes (`index.html#notes`), starred notes pinned first.
- Optional 3D wallpaper engine (`engine.html`): downloads a ~27 MB Depth Anything V2 Small model and runs it on-device via ONNX Runtime Web, so the clock can sit behind the foreground of your own photos.
- Settings → Backup exports and imports your apps, modes, widgets, notes and settings as JSON.

![GlassTab widgets](assets/screenshot-widgets.png)

## Install (load unpacked)

1. Clone or download this repository.
2. Open `chrome://extensions` (or `brave://extensions` / `edge://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. Open a new tab and choose **Keep it** when prompted.

To update, `git pull` and click **↻ Reload** on the GlassTab card in `chrome://extensions`. Settings, apps, widgets and notes are kept in browser storage.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `/` or start typing | Focus search |
| `Enter` | Open top matching app, or search the web |
| `Shift` + `Enter` | Search the web directly |
| `←` `→` | Move between dock apps |
| `↑` | Open the app drawer (Drawer style) |
| `Esc` | Close drawer, menus, dialogs or Notes |
| `⌘/Ctrl` + `N` | New note (in Notes) |
| `⌘/Ctrl` + `D` | Star / unstar note (in Notes) |

## Privacy and permissions

Settings, apps, notes, widgets, watch progress and custom wallpapers live in `chrome.storage.local`, IndexedDB and Cache Storage on your machine.

| Permission | Purpose |
| --- | --- |
| `storage`, `unlimitedStorage` | Save settings, notes, widgets, watch progress and custom wallpapers locally |
| `favicon` | Show browser favicons for your apps |
| `bookmarks` | Show your browser bookmarks in the top-right panel (read only, never stored) |
| `geolocation` | Optional local weather, only if you choose *Use my location* |
| `identity` | Optional Pinterest sign-in for the Pinterest widget |
| `<all_urls>` | Resolve site icons, read Keep Watching progress on streaming tabs, prefill Gemini prompts |

## License

[MIT](LICENSE)
