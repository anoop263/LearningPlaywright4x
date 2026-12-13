# Learning Playwright 4x

A TypeScript project for learning Playwright browser automation. It includes examples for browser setup, test annotations, codegen, browser contexts, and locator commands, along with a standalone static login page.

## Login page

The root `index.html` is a responsive login-page prototype with username, password, Remember me, and Sign up controls. It is static UI only: there is no account service, and form submissions do not send credentials.

To publish the static page with Vercel, import this repository and use the repository root as the project root. No build command or output directory is required. Pushing changes to GitHub alone does not publish the page.

## Requirements

- Node.js (the GitHub Actions workflow uses the current LTS release)
- npm

## Setup

Install the project dependencies and Chromium:

```bash
npm ci
npx playwright install chromium
```

## Examples

| Directory | Topics and examples |
| --- | --- |
| `tests/01_Playwright_Basic/` | Basic Playwright Test usage, standalone browser and context setup, and navigation to a test site. |
| `tests/02_Test_Annotations/` | Playwright annotations including `skip`, `fixme`, `fail`, and `slow`. |
| `tests/03_Playwright_Codegen/` | Codegen-style UI interactions and assertions against TTACart. |
| `tests/04_BCP_Browser_BrowserContext_Page/` | Browser, browser-context, and page setup; parallel tests; and desktop/mobile context configuration. |
| `tests/05_Locator_Commands/` | Page navigation, VWO login, Wingify free-trial validation, Katalon demo login, and student login examples; includes an XPath practice image. |

Files ending in `.spec.ts` are discovered by Playwright Test. The standalone `.ts` browser examples in `tests/01_Playwright_Basic/` are not run by `npx playwright test`; they launch their own browsers.

## Running tests

List tests discovered by Playwright:

```bash
npx playwright test --list
```

Run all discovered tests:

```bash
npx playwright test
```

Run one test file:

```bash
npx playwright test "tests/05_Locator_Commands/14_Task_Automate Student Login.spec.ts"
```

Open Playwright's interactive test UI:

```bash
npx playwright test --ui
```

The Playwright configuration uses Chromium and the HTML reporter. After a test run, open the report with:

```bash
npx playwright show-report
```

Some examples navigate to external websites, so their results depend on those sites being available and retaining the expected UI.

## Continuous integration

The GitHub Actions workflow in `.github/workflows/playwright.yml` installs dependencies and browsers, then runs `npx playwright test` on pushes and pull requests targeting `main` or `master`.
