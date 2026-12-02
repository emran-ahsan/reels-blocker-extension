# 🚫 Reels Blocker – Facebook & Instagram

A lightweight Chrome/Brave (Manifest V3) browser extension that removes Reels from Facebook and Instagram feeds, sidebars, and navigation bars so you can stay focused.

## Features
- Removes Reels from **Facebook** (`www.facebook.com`, `m.facebook.com`) and **Instagram** (`www.instagram.com`)
- Hides Reels shelves in feeds, sidebars, and navigation menus
- Runs cleanly at `document_start` using lightweight CSS & JavaScript (`content.js` + `reels-block.css`)
- Includes a status popup (`popup.html`)
- **Zero data collection** — runs 100% locally in your browser

## How to Install (Chrome / Brave / Edge)
1. Download `Reels-Blocker-Chrome-Extension.zip` from the [Releases](../../releases) page (or clone/download this repository) and extract it to a folder.
2. Open `chrome://extensions` (or `brave://extensions`) in your browser.
3. Turn on **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the extracted folder.

## Files
- `manifest.json` — Chrome Extension Manifest V3 configuration
- `content.js` — DOM observer & Reels removal script
- `reels-block.css` — CSS rules to hide Reels containers immediately
- `popup.html` — Extension toolbar popup UI
- `icon16.png`, `icon48.png`, `icon128.png` — Extension icons

## License
MIT
