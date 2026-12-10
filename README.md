# Jumia Local: React + Playwright workshop

## Release 2 workshop

This is release 2. Read [RELEASE_NOTES_V2.md](RELEASE_NOTES_V2.md) for the eight
new requirements. [WORKSHOP_TEST_CASES.md](WORKSHOP_TEST_CASES.md) remains the
original six-scenario baseline for students to review and update.

The example tests have been removed from this checkout for the student exercise.
`npm test` needs students' own `.spec.ts` files in `tests/`. The original starter
package documentation below describes examples that may no longer be included.


A small, independent classroom shop inspired by Jumia. Eight fictional products,
search, category filters, price sorting, product details, a saved cart and a demo
checkout. All images, styles, React code and product data are served locally.
No account, backend service, CDN, payment or real order is involved.

## Fast start from the classroom ZIP

1. Install **Node.js 20.19 or newer** before class. Verify with `node --version`.
2. Extract the entire ZIP. On Windows, use **Extract All**, then open the extracted
   folder in VS Code. Do not run files from inside the compressed ZIP.
3. Open a terminal in `jumia-local` and run:

```bash
npm start
```

Open **http://localhost:4173**. Keep the terminal running. The supplied `dist/`
folder already contains the built React app. **No npm install or internet is
needed to start the supplied build.** `node server.mjs` does the same thing.

## Run the tests

The classroom ZIP includes the Playwright JavaScript packages. It automatically
uses prepared Chromium, or an installed Microsoft Edge / Google Chrome if no
Chromium installation is found. Safari alone is insufficient for these tests.

```bash
npm test
npm run test:headed
npm run report
```

The tests start and stop their own copy of the shop on port **4183**. You do not
need to start the app first. Port 4173 is for manual use.

Five examples run on desktop and mobile viewports: **10 test executions**.
Each test uses a fresh browser context. A shared fixture blocks external HTTP
requests and fails if the app tries to load anything from the internet.

Run one example:

```bash
npm test -- --project=desktop -g LOCAL05
```

To choose an installed browser explicitly, set `WORKSHOP_BROWSER=msedge` or
`WORKSHOP_BROWSER=chrome` before running `npm test`. See OFFLINE_SETUP.md for the
Windows and macOS commands.

## Student task

Choose **two scenarios** from STUDENT_EXERCISES.md. Copy
`exercises/my-two-tests.starter.ts` to `tests/06-my-tests.spec.ts`, fill in the
actions and assertions, and remove the `test.fixme()` lines when ready.

Instructor reference solutions are in `solutions/` when included in your copy.
They do not run with `npm test`:

```bash
npm run test:solutions
```

## Edit the React app

This is a normal React/Vite source project. While connected, install dependencies
for the current computer, then start development:

```bash
npm ci
npm run dev
```

Vite prints the development URL, normally http://127.0.0.1:5173. After changing
the source, run `npm run build` to refresh `dist/` for `npm start`. To develop
offline, run `npm ci` **before** disconnecting, on that computer's OS and CPU.
The universal classroom ZIP includes the packages needed to run tests, but does
not bundle the platform-specific Vite build toolchain.

## Files

```text
src/                  React components and CSS
public/products.json  Fixed product data
dist/                 Prebuilt offline app (intentionally included)
server.mjs            Static server using Node's built-in HTTP module
tests/                Five runnable Playwright examples
helpers/shop.ts       Shared test helpers and external-network guard
exercises/            Student starter
solutions/            Optional instructor reference tests
OFFLINE_SETUP.md      Windows/macOS preparation and troubleshooting
```

Cart data lives in the current browser's localStorage. Clear site data or use a
fresh browser profile to reset manual practice. Tests isolate storage automatically.
The catalogue is fixed, stock limits apply per cart, and checkout does not alter
the catalogue. Order numbers are deliberately fictional and repeatable.

## Existing qa-workshop-demo repository

This app is self-contained in `jumia-local/`. From the repository root use
`npm run shop:local` or `npm run test:local`. The existing SauceDemo and live
Jumia configurations remain separate.
