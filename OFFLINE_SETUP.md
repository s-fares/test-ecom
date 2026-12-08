# Offline setup for Windows and macOS

## Before students arrive

Distribute `jumia-local-classroom.zip` using USB, a classroom file share or a
pre-session download. Git and GitHub are not required.

Every machine needs:

- Node.js 20.19+ with npm, installed before class. Keep official Windows/macOS
  Node installers on the USB if some students do not have Node.
- A supported browser: Microsoft Edge / Google Chrome, or prepared Chromium.
- The **extracted** project folder, including `dist/` and the supplied Playwright
  packages inside `node_modules/`.

The app itself needs only Node plus `dist/`. Playwright additionally needs its
JavaScript packages and a compatible browser. A ZIP containing only source code
cannot supply missing software on an offline machine.

## Option A: existing Chrome or Edge

The supplied classroom ZIP includes Playwright's portable JavaScript packages.
The test configuration uses a cached Chromium first, then detects Edge or Chrome
in their usual installation folders. On macOS, Safari is not a substitute.
Run `npm test` once on each machine **with Wi-Fi disabled** before class.

If browser detection needs an override, use one of these commands.

Windows PowerShell:

```powershell
$env:WORKSHOP_BROWSER = 'msedge'
npm test
```

Windows Command Prompt:

```bat
set WORKSHOP_BROWSER=msedge
npm test
```

macOS Terminal:

```bash
WORKSHOP_BROWSER=chrome npm test
```

Use `chrome` or `msedge` as appropriate. Browser versions can differ between
machines, so rehearse on the actual classroom computers.

## Option B: prepare a browser bundle

While online, on a representative computer:

```bash
npm run setup:offline
npm test
```

The preparation script downloads Chromium to the project's `.browsers/` folder.
Zip the whole project, including `node_modules/`, `.browsers/` and `dist/`.
Repeat on each required platform: Windows x64, macOS Apple Silicon and/or macOS
Intel. Label those bundles clearly. **A browser copied from macOS does not run on
Windows, and CPU architecture also matters.**

If preparing from source rather than the classroom ZIP, first run `npm ci` while
online. Do not run `npm ci` during the offline lesson: it replaces node_modules
and attempts to fetch packages.

## In class

```bash
npm start
```

Open http://localhost:4173. For automation, in another terminal:

```bash
npm test
```

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `node` / `npm` not recognized | Install Node first, then reopen the terminal |
| Missing `dist` or blank app | Extract the complete classroom ZIP and use `npm start`, not a double-click on index.html |
| Missing Playwright package | Preserve the ZIP's node_modules, or run npm ci while online before class |
| Browser executable missing | Use installed Edge/Chrome, or prepare a matching `.browsers` bundle before class |
| Port 4173 already in use | Stop the earlier server with Ctrl+C |
| Port 4183 already in use | Stop the other test run before starting another |
| Script execution blocked in PowerShell | Use Command Prompt, or run `node server.mjs` and `node scripts/playwright.mjs test`; no policy change is needed |
| Need to modify React offline | Install the full dependencies on that OS before class; the prebuilt app does not need the build toolchain |

Playwright browser management: https://playwright.dev/docs/browsers
Node installers: https://nodejs.org/en/download
