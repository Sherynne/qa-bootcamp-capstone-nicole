# Toolshop Search – QA Capstone

Automated UI and API tests for product search and category filtering on the Toolshop practice site, written with Playwright and TypeScript.

- **Site under test:** https://practicesoftwaretesting.com/
- **API under test:** https://api.practicesoftwaretesting.com/
- **Note:** the live site is used as a stand-in for release 2.4. Its footer shows v2.5, so results are conditional on the live site matching the intended release.

## How to run the tests

From the project root:

```
npm install
npx playwright install chromium
npx playwright test
```

To run one file, for example the search-input tests with a visible browser:

```
npx playwright test tests/ui/search-input.spec.ts --headed
```

The suite runs with one worker (`workers: 1` in `playwright.config.ts`). With four parallel workers the live site was slow enough to cause timeouts, so please don't raise it.

## What the suite covers

Eight automated tests, all read-only (nothing is created, changed or deleted), with test data discovered at runtime and no fixed waits:

| Scenario | Type | What it checks |
|---|---|---|
| TS-06 | UI | Searching an exact product name returns exactly that product |
| TS-07 | UI | Searching part of a name returns only products containing it |
| TS-08 | UI | Searching in uppercase gives matching results (not case-sensitive) |
| TS-09 | UI | A search with no matches shows no products and a no-results message |
| TS-10 | UI | Searching with an empty box restores the full catalogue (known failure, DEF-01) |
| TS-10b | UI | The X button restores the full catalogue (the workaround for DEF-01) |
| TS-12 | API | `GET /products?by_category=<id>` returns only products in that category |
| TS-31 | UI | Spaces around a search term are ignored |

One scenario was also checked by hand: TS-10, which is how DEF-01 was confirmed.

Test files are in `tests/ui/` and `tests/api/`. UI locators live in a page object, `tests/Pages/HomePage.ts`.

## What the suite does not cover

- **Price filtering (TS-01 to TS-05).** This is the highest-ranked risk in the test plan. It was deferred until the endpoint and parameters the page uses are confirmed.
- Sorting by name and price, pagination, and combined search, category and price filters (TS-13 to TS-30, except TS-12).
- Special characters, very long input, searching descriptions and performance (TS-11, TS-32, TS-33, TS-28).
- Comparing UI results with API results.
- Browsers other than Chromium, mobile and accessibility.
- Most search tests use one term from one product, so they show the behaviour works for that case, not for every product.

Full details, risks and results are in [`docs/test-plan.md`](docs/test-plan.md).

## Known defects (expected failures)

| ID | Test | Summary |
|---|---|---|
| DEF-01 | TS-10 | After a search, clicking Search with the emptied search box keeps the previous results instead of showing the full catalogue. The X button restores the list. |

TS-10 is marked with `test.fail()`, so it is reported as an expected failure and the run stays green. When the site is fixed, the test will report an unexpected pass, which is the signal to remove `test.fail()` and close the defect. Because `test.fail()` accepts any failure, check that TS-10's failure output shows the list staying on one product and not a timeout.

Full steps and evidence are in [`docs/defects.md`](docs/defects.md).

## Unfinished work

There are no unfinished or half-written tests in this repository. Scenarios that were not run are listed in the test plan, not left as stub tests.

## Evidence and documents

- `screenshots/` – screenshots saved by the tests, the DEF-01 screenshots, and the TS-12 terminal output
- `docs/test-plan.md` – scope, risks, scenarios, results
- `docs/defects.md` – defect reports
- `docs/ai-log.md` – how AI was used, and where it was wrong
