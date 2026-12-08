# Learning Playwright 4x

A small TypeScript project for learning browser automation with Playwright. The examples cover a basic Playwright Test, separate browser contexts, direct browser control, and a simple page-navigation test.

## Requirements

- Node.js (the GitHub Actions workflow uses the current LTS release)
- npm

## Setup

Install the project dependencies and the Chromium browser used by the configuration:

```bash
npm ci
npx playwright install chromium
```

## Examples

| File | What it demonstrates |
| --- | --- |
| `tests/01_example.spec.ts` | A Playwright Test test using the `page` fixture to open `https://playwright.dev/`. A title assertion and a second example are present as commented-out code. |
| `tests/02_multiple_context.ts` | Launching Chromium directly and creating two independent browser contexts, one for an admin and one for a viewer. Each context opens the VWO login page and is closed before the browser. |
| `tests/03_normal_pw.ts` | Using the `Browser`, `BrowserContext`, and `Page` types with the Playwright browser API; opens `https://example.com`, logs its title, and closes the page, context, and browser. |
| `tests/04_tta-verify.spec.ts` | A Playwright Test test that navigates to `https://sdet.live`. |

The `.spec.ts` files are discovered by Playwright Test. The two files without `.spec.ts` or `.test.ts` in their names are standalone examples, so `npx playwright test` does not run them. To run those through the test runner, give them recognized test filenames and put their browser actions inside a `test()` block.

## Running tests

List the tests Playwright discovers:

```bash
npx playwright test --list
```

Run all discovered tests:

```bash
npx playwright test
```

Run one test file:

```bash
npx playwright test tests/01_example.spec.ts
```

Open Playwright's interactive test UI:

```bash
npx playwright test --ui
```

The project configuration in `playwright.config.ts` runs tests with Chromium. The configured HTML report can be opened after a run with:

```bash
npx playwright show-report
```

## Continuous integration

The GitHub Actions workflow in `.github/workflows/playwright.yml` installs dependencies and browsers, then runs `npx playwright test` on pushes and pull requests targeting `main` or `master`.
