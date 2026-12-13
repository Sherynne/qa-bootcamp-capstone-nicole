# Toolshop Release 2.4 – Test Plan

**Feature:** Product search, category filtering, price filtering and sorting  
**Application:** Toolshop  
**Test environment:** Live Toolshop website and API  
**Planned duration:** Three days  
**Plan status:** Updated – product-owner answers incorporated; remaining assumptions documented; TS-06, TS-07, TS-08, TS-09, TS-10, TS-12 and TS-31 executed, one defect raised (see Section 8)  
**Release representation:** The live site is being used as a stand-in for release 2.4. Any release recommendation is conditional on the live site matching the intended release.

---

## 1. Scope

The purpose of this test effort is to assess whether shoppers can find products accurately and efficiently using product search, category filters, price filters and sorting.

The following features and behaviours are in scope:

| ID | Area | What will be tested | Priority |
|---|---|---|---|
| S1 | Product search | Exact and partial product-name searches, case-insensitive matching, leading/trailing spaces, special characters, no-match searches and empty searches. | High |
| S2 | Category filtering | Filtering by category, parent category and subcategory, and verifying the products returned. | High |
| S3 | Price filtering | Minimum and maximum prices, inclusive boundaries, one-sided ranges if supported, invalid ranges and exclusion of out-of-range products. | High |
| S4 | Sort by name | Alphabetical ordering in supported directions. | High |
| S5 | Sort by price | Numeric price ordering in supported directions, including equal-price products. | High |
| S6 | Combined discovery | Search, category filtering and price filtering used together, followed by sorting. | High |
| S7 | API behaviour | Validate product search, category and price filters, sorting, pagination and response data. Compare API results with UI results where the endpoint contract permits. | High |
| S8 | Pagination | Confirm that sorting applies to all matching results and that paging does not introduce missing or duplicated products. | High |
| S9 | Performance | Measure representative search, filtering and sorting response times against the product owner's target of about two seconds under normal conditions. | Medium |
| S10 | Usability | Check result counts, clear no-results messages, active filter visibility and clearing/resetting filters. | Medium |
| S11 | Dynamic catalogue | Discover products and category identifiers at runtime. Do not hard-code catalogue counts, product IDs or category IDs. | High |
| S12 | Input handling | Check that special characters and long search terms do not break the search page. | High |

Testing will combine exploratory/manual checks, TypeScript UI automation and TypeScript API automation. Findings will be recorded with reproducible steps and evidence such as screenshots, request URLs, response bodies and test output.

## 2. Exclusions

The following areas are excluded from this focused release test because they are outside the product-discovery requirements or cannot be tested thoroughly within the three-day timebox.

| ID | Excluded area | Reason |
|---|---|---|
| E1 | User registration and login workflows | Authentication is not part of the search, filter and sort requirements. |
| E2 | Shopping cart and checkout workflows | Purchasing workflows are outside the defined feature scope. |
| E3 | Payment processing | Payment functionality is unrelated to this release feature. |
| E4 | Order management and delivery tracking | These workflows are outside product discovery. |
| E5 | Full security penetration testing | The timebox is focused on functional product discovery. Relevant input-handling or security issues noticed during testing will still be recorded, but this is not a security assessment. |
| E6 | Exhaustive testing across every browser and device | The timebox does not allow a full compatibility matrix. Testing will use the agreed primary browser and environment. |
| E7 | Mobile-specific and accessibility testing | The product owner has not defined mobile or accessibility requirements for this release. These areas are therefore not included in the current test scope. |
| E8 | Full-scale load, stress and soak testing | This requires additional infrastructure, workload modelling and time. Basic response-time checks are included. |
| E9 | Testing every catalogue item individually | The catalogue changes. Representative and dynamically discovered data will be used instead of exhaustive item-by-item checks. |

These exclusions do not mean the excluded areas are defect-free; they are outside this test effort.

## 3. Assumptions

The following assumptions remain provisional where the product owner has not defined the expected behaviour. Confirmed product-owner answers are recorded as requirements rather than assumptions.

| ID | Unclear point | Current expected behaviour or assumption | Status/source |
|---|---|---|---|
| A1 | Searchable fields | Search is expected to match product names. Searching descriptions or other fields is not included unless confirmed. | Unresolved assumption |
| A2 | Parent categories | Selecting a parent category is assumed to include products in its subcategories. | Unresolved assumption |
| A3 | Multiple categories | Only one category is assumed to be selectable at a time unless multiple selection is confirmed. | Unresolved assumption |
| A4 | Invalid price range | A minimum price greater than the maximum should produce clear validation feedback and should not silently appear as a normal empty result. | Unresolved assumption |
| A5 | One-sided price range | A shopper may be able to set only a minimum or only a maximum price. This requires confirmation. | Unresolved assumption |
| A6 | Sorting directions | Name and price sorting are expected to support ascending and descending directions, based on the feature brief. | Brief; exact control behaviour to verify |
| A7 | Changing active filters | When one filter is changed, other active criteria are assumed to remain applied unless the product owner specifies otherwise. | Unresolved assumption |
| A8 | UI/API consistency | UI results are expected to correspond to API results for equivalent criteria, accounting for pagination and presentation, once the intended endpoint contract is established. | Unresolved assumption |
| A9 | Catalogue refresh | Tests should retrieve current products and category identifiers dynamically. The exact application caching or refresh behaviour is not defined. | Test-data control; refresh behaviour unresolved |
| A10 | Equal sort values | Products with equal names or prices should remain consistently ordered, using a stable secondary order if one is available. No specific tie-breaking rule has been defined. | Unresolved assumption |
| A11 | Maximum search length | The application should handle long search input safely without crashing or breaking the page. The maximum supported input length is not defined. | Unresolved assumption |
| A12 | Performance measurement | The target is about two seconds under normal conditions. The precise measurement point and detailed test conditions are not defined. | Product-owner answer; measurement details to document |

### Confirmed product-owner requirements

The following behaviours have been confirmed and must be used as expected results:

1. Search is not case-sensitive. Capital letters do not affect matching.
2. Search matches part of a product name, including text appearing anywhere in the name.
3. An empty search displays the full catalogue.
4. Leading and trailing spaces in search input are ignored.
5. Special characters are treated as plain text and must never break the page.
6. Both minimum and maximum price-range boundaries are inclusive.
7. Search, category and price filters can be combined, and all selected criteria apply together.
8. Sorting applies to all matching results, not only the currently visible page.
9. When no products match, the application displays a clear message rather than a blank page.
10. Search, filtering and sorting should complete in about two seconds under normal conditions.

The product owner has not decided the expected behaviour for equal-price products, mobile and accessibility requirements, or the maximum search-input length.

### API exploration note

Exploration showed that `/products/search` and `/products` behaved differently for sorting and price-range parameters. The `/products` endpoint accepted a `q` parameter that was not listed in the documentation, while `/products/search` appeared to ignore sorting and price-range parameters during exploration.

These observations are evidence for further investigation, not proof that either endpoint is correct. The intended endpoint responsibilities and supported parameters must be checked against the API documentation and clarified with the product owner or development team before treating endpoint differences as defects.

## 4. Risks

Likelihood and impact use the following scale:

- **Low:** Unlikely or minor inconvenience.
- **Medium:** Could reasonably happen or cause noticeable disruption.
- **High:** Likely or could cause a major customer or business problem.

Ratings are preliminary qualitative assessments based on the feature requirements and exploration, not measured production probabilities.

| Rank | Risk | Likelihood | Impact | Why it matters | Test idea |
|---:|---|---|---|---|---|
| 1 | Price filtering returns products outside the selected range. | High | High | Shoppers may see products outside their budget, reducing trust and potentially losing sales. | Apply different price ranges and verify that every result is within both inclusive boundaries. |
| 2 | Search returns irrelevant or incomplete products. | Medium | High | Shoppers may not find products they want, causing missed sales. | Test exact, partial, mixed-case, whitespace and unmatched searches against current catalogue data. |
| 3 | Sorting displays products in the wrong order. | High | High | Shoppers may make decisions using misleading price or name ordering. | Verify ascending and descending order across all matching results and pages. |
| 4 | Search, filters and sorting fail when combined. | High | High | A shopper may receive incorrect results after applying multiple controls. | Combine search, category and price filters, then sort and verify every result. |
| 5 | UI and API return inconsistent results. | Medium | High | The application may display incorrect or incomplete product information. | Compare UI results with the appropriate API response after confirming endpoint responsibilities. |
| 6 | Pagination and sorting produce missing, duplicated or locally sorted results. | Medium | High | Shoppers may miss relevant or cheaper products. | Verify global ordering and uniqueness across pages. |
| 7 | Search, filtering or sorting responses are too slow. | Medium | High | Slow interactions can frustrate shoppers and contribute to abandonment. | Measure representative operations against the approximately two-second target under normal conditions. |
| 8 | Special-character or long search input breaks the page. | Medium | High | Shoppers may be unable to search or use the application reliably. | Search with representative special characters and long inputs; verify the page remains usable. |
| 9 | Parent-category selection excludes subcategory products unexpectedly. | Medium | Medium | Shoppers may miss products they expect under a broad category. | Compare parent-category results with descendant-category products. |
| 10 | Invalid price ranges have no clear validation feedback. | Medium | Medium | Shoppers may not understand why no products appear. | Enter a minimum greater than the maximum and inspect feedback. |
| 11 | Dynamic catalogue changes break tests or cause stale results. | High | Medium | Hard-coded IDs and counts create brittle tests and unreliable QA results. | Discover current products and categories at runtime. |
| 12 | Equal-price products are ordered inconsistently. | Medium | Medium | Results may appear unstable when products have the same price. | Identify equal-price products and repeat sorting to check consistency; record the unresolved tie-breaking requirement. |
| 13 | Results and filter controls are difficult to understand or reset. | Medium | Medium | Shoppers may struggle to understand or recover from their selected criteria. | Check active-filter labels, result counts, empty-state feedback and reset behaviour. |

Testing will start with the highest-ranked risks. Core search, price filtering, sorting, combined filtering and input-handling scenarios will receive priority. Lower-ranked usability checks will follow once the core behaviours have been assessed.

## 5. Scenarios

**Sources of expected results:**

- **Brief:** Explicit requirement in the capstone brief.
- **Product owner answer:** Confirmed expected behaviour supplied by the product owner.
- **API documentation:** Documented API contract.
- **Assumption A#:** Provisional expected behaviour listed in Section 3.

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS-01 | Filter products by a valid price range (positive). | 1. Retrieve current products. 2. Choose a valid minimum and maximum. 3. Apply the range. 4. Inspect every result price. | Every returned product has a price within the selected range. | Brief; Product owner answer | API + UI | Yes |
| TS-02 | Include products exactly at both price boundaries (boundary). | 1. Dynamically identify products with known prices. 2. Set the range to include an exact product price as a boundary. 3. Apply the filter. | Products priced exactly at either boundary are included. | Product owner answer | API + UI | Yes |
| TS-03 | Exclude products below and above the selected price range (negative/boundary). | 1. Identify products below, within and above a chosen range. 2. Apply the range. 3. Inspect returned prices. | Only products within the selected range are returned. Products below and above it are excluded. | Brief; Product owner answer | API + UI | Yes |
| TS-04 | Reject or clearly handle a minimum price greater than the maximum (negative). | 1. Enter a minimum greater than the maximum. 2. Apply the filter. 3. Inspect the UI/API response and feedback. | The invalid range is clearly rejected or explained. It is not silently presented as an ordinary valid search with zero matches. | Assumption A4 | API + UI | Yes |
| TS-05 | Apply minimum-only and maximum-only price filters (boundary/positive). | 1. Apply a minimum without a maximum. 2. Record results. 3. Apply a maximum without a minimum. 4. Record results. | Each one-sided range returns products satisfying the specified bound, if one-sided filtering is supported. | Assumption A5 | API + UI | Yes, after confirmation |
| TS-06 | Search using a valid exact product name (positive). | 1. Retrieve a current product name from the catalogue. 2. Search for that name. 3. Compare results with the catalogue. | Matching product(s) are returned and unrelated products are excluded. | Brief; Product owner answer | API + UI | Yes – UI automated (`tests/ui/search.spec.ts`); API comparison not yet done |
| TS-07 | Search using a partial product name (positive). | 1. Select a current product name. 2. Search using a distinctive substring. 3. Inspect matching products. | Products containing the partial search term anywhere in their names are returned. | Product owner answer | API + UI | Yes – UI automated (`tests/ui/search-partial.spec.ts`); API comparison not yet done |
| TS-08 | Search using different letter casing (positive/boundary). | 1. Search for a term in lowercase. 2. Repeat in uppercase and mixed case. 3. Compare result sets. | Equivalent searches return equivalent results regardless of letter casing. | Product owner answer | API + UI | Yes – UI automated (`tests/ui/search-partial.spec.ts`); API comparison not yet done |
| TS-09 | Search for a term with no matching products (negative). | 1. Use a distinctive term confirmed not to exist in the current catalogue. 2. Search. 3. Inspect the UI and API response. | No products are returned and the UI displays a clear no-results message. | Product owner answer | API + UI | Yes – UI automated (`tests/ui/search-input.spec.ts`); API check not yet done |
| TS-10 | Clear the search field (boundary). | 1. Search for a term that returns products. 2. Clear the search field. 3. Observe the result list. | The full current catalogue is displayed. | Product owner answer | UI + API | Yes – UI automated (`tests/ui/search-input.spec.ts`): TS-10 (Search button with empty box) is an expected failure for DEF-01; TS-10b (X control) checks the workaround. API check not yet done |
| TS-11 | Search a product description rather than its name (negative/coverage). | 1. Identify a word present in a product description but not its name. 2. Search for that word. 3. Inspect results. | Results follow the confirmed searchable-field rule. Until clarified, searching product descriptions is not assumed to be supported. | Assumption A1 | API + UI | Manual investigation first |
| TS-12 | Filter by a valid category (positive). | 1. Retrieve current categories and IDs. 2. Select a category. 3. Verify every returned product's category association. | All returned products belong to the selected category and unrelated products are excluded. | Brief; API documentation | API + UI | Yes – API automated (`tests/api/category-filter.spec.ts`); UI comparison not yet done |
| TS-13 | Select a parent category with products in subcategories (positive/edge). | 1. Retrieve the current category tree. 2. Identify a parent and its descendants. 3. Select the parent. 4. Compare results with descendant-category products. | Results include the parent and descendant products if that is the confirmed rule. | Assumption A2 | API + UI | Yes, after confirmation |
| TS-14 | Select a category with no matching products (negative). | 1. Dynamically identify an available category with no products, if one exists. 2. Apply it. 3. Inspect the result state. | An empty result is shown with a clear message. No unrelated products appear. | Product owner answer | API + UI | Yes, if suitable data exists |
| TS-15 | Select multiple categories (positive/edge). | 1. Attempt to select two categories. 2. Inspect selected controls and results. 3. Compare with the confirmed selection rule. | The UI and API follow the agreed single- or multiple-category behaviour. | Assumption A3 | UI + API | Yes, after confirmation |
| TS-16 | Sort products by name ascending (positive). | 1. Retrieve the full matching result set. 2. Sort by name ascending. 3. Compare adjacent product names. | Products are in the required A-to-Z order across the complete result set. | Brief; Assumption A6 | API + UI | Yes |
| TS-17 | Sort products by name descending (positive). | 1. Retrieve the full matching result set. 2. Sort by name descending. 3. Compare adjacent product names. | Products are in the required Z-to-A order across the complete result set. | Brief; Assumption A6 | API + UI | Yes |
| TS-18 | Sort products by price ascending (positive). | 1. Retrieve the full matching result set. 2. Sort by price ascending. 3. Compare adjacent numeric prices. | Prices are in non-decreasing order across the complete result set. | Brief; Assumption A6 | API + UI | Yes |
| TS-19 | Sort products by price descending (positive). | 1. Retrieve the full matching result set. 2. Sort by price descending. 3. Compare adjacent numeric prices. | Prices are in non-increasing order across the complete result set. | Brief; Assumption A6 | API + UI | Yes |
| TS-20 | Sort products with equal names or prices (edge). | 1. Dynamically find equal sort values if available. 2. Sort the results. 3. Repeat the request and compare ordering. | Equal values are handled consistently according to the stated assumption. No records are lost. | Assumption A10 | API + UI | Yes, if suitable data exists |
| TS-21 | Combine search, category and price filters (integration). | 1. Search for a current product term. 2. Apply a category. 3. Apply a price range. 4. Verify every returned product against all criteria. | Every result satisfies the search, category and price constraints simultaneously. | Product owner answer | API + UI | Yes |
| TS-22 | Apply sorting after search and filters (integration). | 1. Apply a search term, category and price range. 2. Sort the remaining results. 3. Verify membership and order. | The same filtered result set is correctly sorted. Sorting does not remove the other criteria. | Product owner answer; Brief | API + UI | Yes |
| TS-23 | Change one filter while other criteria are active (integration). | 1. Apply search and category. 2. Add a price range. 3. Change the category or price range. 4. Inspect all active criteria. | All selected search, category and price criteria apply together. Whether changing one control preserves every other control remains an assumption until confirmed. | Product owner answer; Assumption A7 | UI + API | Yes |
| TS-24 | Compare UI search results with API search results (consistency). | 1. Search the UI using a selected term. 2. Capture the actual network request and response. 3. Execute the equivalent API request using the confirmed endpoint and parameters. 4. Compare product identities and pagination. | UI and API represent the same matching result set for equivalent criteria, allowing for presentation and pagination differences. | Assumption A8; API documentation | API + UI | Yes, after endpoint clarification |
| TS-25 | Verify intended behaviour of `/products` and `/products/search` (API contract). | 1. Send equivalent search requests to both endpoints. 2. Add sorting and price parameters where supported. 3. Compare status, response and result data with documented endpoint responsibilities. | Each endpoint behaves according to its documented and confirmed contract. Unsupported parameters are not treated as supported behaviour. | API documentation; endpoint clarification required | API | Yes |
| TS-26 | Verify sorting across pages (pagination). | 1. Request page 1 and subsequent pages with the same sort. 2. Combine results in page order. 3. Check global ordering and duplicate identities. | The complete result set is globally sorted, with no unexpected duplicates or missing records between pages. | Product owner answer; API documentation | API + UI | Yes |
| TS-27 | Verify page boundaries and final page (boundary). | 1. Retrieve the current total and page size. 2. Request the first page, a middle page and the final page. 3. Check records and page metadata. | Pages contain the expected current records. The final page handles the remaining records correctly. | API documentation | API | Yes |
| TS-28 | Measure search, filtering and sorting response times (performance). | 1. Run representative requests under recorded normal conditions. 2. Capture response durations. 3. Compare with the product owner's target. | Operations complete in about two seconds under normal conditions. Record the measurement method and conditions. | Product owner answer | API + UI | Yes |
| TS-29 | Verify no-results and active-filter feedback (usability). | 1. Apply criteria that return no products. 2. Inspect the message and active filters. 3. Clear one filter and then reset all filters. | The UI displays a clear no-results message rather than a blank page. Recovery and reset behaviour are checked separately against the available requirements. | Product owner answer; Assumption A7 | UI | Yes |
| TS-30 | Verify dynamic product and category discovery (test reliability). | 1. Retrieve the current product list and category tree at test runtime. 2. Select valid current data. 3. Run tests without fixed IDs or fixed total counts. | Tests use current catalogue data and do not fail merely because product counts or category IDs change. | API documentation; test-data control | API + UI | Yes |
| TS-31 | Search with leading and trailing spaces (input handling). | 1. Select a valid product name or partial term. 2. Search using the term without spaces. 3. Repeat with spaces before and after the term. 4. Compare result sets. | Leading and trailing spaces are ignored, and equivalent searches return equivalent results. | Product owner answer | API + UI | Yes – UI automated (`tests/ui/search-input.spec.ts`); API check not yet done |
| TS-32 | Search using special characters (input handling). | 1. Enter representative special characters in the search field. 2. Submit the search. 3. Inspect the result and page behaviour. 4. Repeat with a search term containing ordinary text and special characters. | Special characters are treated as plain text. The page does not crash, freeze or become unusable. | Product owner answer | API + UI | Yes |
| TS-33 | Search using a long input (boundary/input handling). | 1. Enter a long search term. 2. Submit the search. 3. Inspect the page and response. 4. Repeat with increasingly long inputs within reasonable test limits. | The application handles long input safely and remains usable. The exact maximum supported length and expected validation behaviour remain to be confirmed. | Assumption A11 | API + UI | Yes, after defining reasonable test limits |

### Scenario notes

- The brief explicitly requires product-name search, category and price filtering, sorting by name and price, and accurate, quick and understandable results.
- Confirmed product-owner answers are the expected-result source for the behaviours they define.
- Where the product owner has not defined exact behaviour, the expected result is tied to a named assumption or is marked for clarification.
- The live behaviour observed during exploration is evidence for investigation, not itself the source of the expected result.
- If a scenario depends on data that is not present in the current catalogue, such as equal prices or an empty category, record it as blocked or not applicable for that run rather than inventing test data.
- Confirm exact parameter syntax and supported values in Swagger before implementing API automation.
- The endpoint differences observed during exploration must be investigated before endpoint-dependent assertions are treated as authoritative.

### Automation approach

UI scenarios use TypeScript and Playwright UI automation. API scenarios use TypeScript API automation.

Automation should prioritise repeatable, stable and high-risk behaviours. Test data should be discovered dynamically at runtime. Do not hard-code product counts, product IDs or category IDs.

The automated scenarios so far are:

1. **TS-06 – Search using a valid exact product name:** UI, Playwright (`tests/ui/search.spec.ts`).
2. **TS-12 – Filter by a valid category:** API, Playwright `request` fixture (`tests/api/category-filter.spec.ts`).
3. **TS-07 – Search using a partial product name:** UI, Playwright (`tests/ui/search-partial.spec.ts`).
4. **TS-08 – Search using different letter casing:** UI, Playwright (`tests/ui/search-partial.spec.ts`).
5. **TS-09 – Search for a term with no matching products:** UI, Playwright (`tests/ui/search-input.spec.ts`).
6. **TS-10 – Searching with an empty box restores the full catalogue:** UI, Playwright (`tests/ui/search-input.spec.ts`). This test currently fails against the site (DEF-01), so it is marked with `test.fail()`. The suite stays green, and the test will report an unexpected pass once the defect is fixed, which is the signal to remove the marker.
7. **TS-10b – The X control restores the full catalogue:** UI, Playwright (`tests/ui/search-input.spec.ts`). Covers the workaround for DEF-01.
8. **TS-31 – Leading and trailing spaces are ignored:** UI, Playwright (`tests/ui/search-input.spec.ts`).

All of these are read-only, discover their test data at runtime, use no fixed waits (`expect.poll` and auto-waiting locators), and use a page object (`tests/Pages/HomePage.ts`) for UI locators. The suite runs with one worker (see Section 6).

Price filtering (TS-01 to TS-05) remains the highest-ranked risk. Its automation is deferred until the endpoint and parameters used by the UI have been confirmed from the browser's network requests and the API documentation.

## 6. Test Data and Environment

### Environment

| Item | Details |
|---|---|
| UI under test | Live Toolshop website: https://practicesoftwaretesting.com/ |
| API under test | Toolshop API: https://api.practicesoftwaretesting.com/ |
| API documentation | https://api.practicesoftwaretesting.com/api/documentation |
| Automation language | TypeScript |
| UI automation | Playwright |
| API automation | Playwright API request or the agreed TypeScript HTTP client |
| Browser | Chromium, using the agreed local test setup |
| Test management/evidence | Test plan, automated test output, screenshots, request/response evidence and defect reports in the capstone repository |

### Data required

- Current product names and product records retrieved at runtime.
- Current category list and category hierarchy retrieved at runtime.
- Current category IDs looked up from category names rather than hard-coded.
- Product prices suitable for testing normal ranges, exact boundaries and out-of-range values.
- Search terms derived from current product names for exact, partial and case-variation checks.
- Search terms with leading and trailing spaces.
- Representative special-character search inputs.
- A distinctive search term confirmed not to exist in the current catalogue.
- Products with equal prices or names if such records exist.
- A category with descendants and, if available, a category with no products.
- Enough records to test more than one page.
- Long search inputs for safe input-handling checks.

### Test-data rules

1. Do not hard-code product counts, product IDs or category IDs.
2. Fetch current catalogue and category data at runtime.
3. Derive expected results from current data and confirmed requirements, not from a fixed list copied from one day's catalogue.
4. Record the data and request used for each failure so the result can be reproduced.
5. Avoid changing live product data. Use read-only requests and non-destructive UI/API operations.
6. Record the date and time of execution because the catalogue may change during the test period.
7. If suitable boundary or tie-test data is unavailable, record the scenario as blocked or not applicable rather than inventing records.
8. Record the exact endpoint and parameters used for API assertions.

### Environment limitations

The live application is being used as a stand-in for release 2.4 because no release candidate or source code is available. The final recommendation therefore depends on confirmation that the live site represents the release being assessed. The application footer displays version v2.5 (built 2026-11-26).

Results may also be affected by live catalogue changes, network conditions or concurrent users. Response-time results must therefore include the test conditions and measurement method.

During a full-suite run with four parallel workers, several UI tests timed out because the live site was slow to load. The same tests passed when run with one worker, so the suite is configured with `workers: 1`. Parallel load on the live site can therefore produce false failures.

## 7. Release Criteria

The QA recommendation will be based on the agreed requirements, risk severity, test results, open defects and the representativeness of the live environment.

### Ship

Recommend **Ship** only when:

- All agreed high-priority scenarios have been executed and passed.
- Search returns the correct matching products according to the confirmed case-insensitive and partial-match rules.
- Leading and trailing spaces are handled correctly.
- Special characters do not break the page.
- Category and price filters return only products that meet the confirmed criteria.
- Both price-range boundaries are inclusive.
- Name and price sorting work in the required directions.
- Sorting applies to all matching results, not only the visible page.
- Combined search, category and price filtering work correctly.
- UI and API results are consistent for equivalent criteria where the endpoint contract has been confirmed.
- Pagination does not cause missing, duplicated or incorrectly ordered results.
- No open critical or high-severity defects remain.
- Performance meets the product owner's approximately two-second target under normal conditions.
- The live site is confirmed to represent release 2.4.
- Test evidence is complete and remaining risks are acceptable.

### Ship with known risks

Recommend **Ship with known risks** only when:

- All critical customer journeys and high-priority scenarios pass.
- No open critical defect remains.
- Any remaining defects have been documented with impact, likelihood, evidence and workarounds where available.
- The product owner explicitly accepts the remaining risks.
- The affected functionality is limited or has a reasonable workaround.
- The live-site/release-representativeness limitation is clearly disclosed.
- There is an agreed follow-up owner and plan for unresolved issues.

Incorrect price filtering, materially incorrect search results or broken combined filtering should not be treated as minor known risks.

### Hold

Recommend **Hold** if any of the following applies:

- A critical or high-impact defect causes shoppers to see materially incorrect products or prices.
- Price filtering includes products outside the selected range.
- Search results are materially incomplete or irrelevant.
- Special-character input causes the page to crash or become unusable.
- Required sorting is incorrect or combined search/filter/sort operations produce wrong results.
- UI and API inconsistencies cause incorrect customer-visible results.
- Pagination causes products to be omitted, duplicated or materially misordered.
- Performance fails the agreed threshold in a way that materially harms the shopping experience.
- High-priority scenarios remain untested and their associated risks cannot be accepted.
- The product owner has not accepted a material known risk.
- There is insufficient confidence that the live site represents release 2.4 and no conditional basis for a safe recommendation can be established.

### Evidence required for the final recommendation

The release summary will include:

- Scenarios planned, executed, passed, failed and blocked.
- Automated UI and API test results.
- Defect reports with reproducible steps and supporting evidence.
- Outstanding assumptions and product-owner decisions.
- Known risks and their likelihood and impact.
- Performance measurements and the conditions under which they were collected.
- API endpoint and parameter investigation findings.
- Confirmation, or lack of confirmation, that the live site represents release 2.4.

### Final recommendation statement

The QA recommendation is based on testing the live Toolshop site and API as a stand-in for release 2.4. It is valid for the release only if the team confirms that the live environment matches the intended release in functionality, configuration and deployed changes. If that equivalence cannot be confirmed, the recommendation will be conditional and the limitation will be stated explicitly.

## 8. Execution Results

**Execution date:** 12 December 2026  
**Environment:** Live Toolshop site and API (stand-in for release 2.4), Chromium via Playwright, one worker  
**Note:** Catalogue data was discovered at runtime. In these runs the product used was "Combination Pliers".

| Scenario | Type run | Result | Observation | Evidence |
|---|---|---|---|---|
| TS-06 | UI (automated) | Pass | Searched for a product name taken from the catalogue at runtime ("Combination Pliers"). Results were filtered to exactly that product. | screenshots/TS-06-search-success.png |
| TS-07 | UI (automated) | Pass | Searched "Pliers", a partial term taken from the product name. All returned products contained the term and "Combination Pliers" was among them. | screenshots/TS-07-partial-search.png |
| TS-08 | UI (automated) | Pass | Searched "PLIERS" in uppercase. All returned products contained the term and "Combination Pliers" was among them, matching the mixed-case search. | screenshots/TS-08-case-insensitive.png |
| TS-09 | UI (automated) | Pass | Searched a term that matches no product ("zzqxv-no-such-product"). The product list was empty and the no-results message was displayed. | screenshots/TS-09-no-results.png |
| TS-10 | UI (automated) and manual reproduction | **Fail** | After searching "Combination Pliers" the search box empties itself. Clicking Search with the empty box left the list on one product instead of showing the full catalogue. Clicking the X button restored the full listing (also covered by automated test TS-10b). See DEF-01. | screenshots/DEF-01-empty-search-keeps-results.png, screenshots/DEF-01-x-restores-list.png |
| TS-12 | API (automated) | Pass | `GET /categories`, then `GET /products?by_category=<id>`. Returned HTTP 200, and every product's `category.id` matched the requested category. | screenshots/evidence-TS-12.txt (terminal output) |
| TS-31 | UI (automated) | Pass | Searched the last word of a product name with and without leading and trailing spaces. Both searches returned the same set of products. | screenshots/TS-31-spaces.png |

### Scenarios not yet run

TS-01 to TS-05, TS-11, TS-13 to TS-30, TS-32 and TS-33 have not been executed. They are not recorded as passed. Price filtering (TS-01 to TS-05) is the next priority.

### Limits of these results

- TS-06, TS-07, TS-08 and TS-31 each used one search term from one product. They show the behaviour works for that case, not for every product.
- TS-09 used a single nonsense term.
- TS-06 to TS-10 and TS-31 were checked in the UI only. TS-12 was checked through the API only. The UI/API consistency check (A8, TS-24) has not been done.
- In TS-07 and TS-08, every result contained the search term in its name. This is consistent with A1 (search matches names) for this term, but it does not confirm whether descriptions are searched (TS-11).
- On the unfiltered homepage, "Pliers" and "Combination Pliers" both appear. A search for "Combination Pliers" returned only the exact product, so the TS-06 test waits for the list to filter before checking results (it uses `expect.poll`).
- TS-12 selected the first category that returned products. It did not test parent/subcategory behaviour (A2, TS-13).
- TS-10 is marked as an expected failure (`test.fail()`), so a green run does not mean the defect is fixed. A failure for another reason, such as a timeout, would also be reported as an expected failure, so its failure output must be checked.
- UI tests ran with one worker. In a run with four parallel workers several of them timed out because the site was slow, so results from parallel runs against the live site are not reliable.

### Defects

| ID | Scenario | Summary | Severity | Status |
|---|---|---|---|---|
| DEF-01 | TS-10 | After a search, clicking Search with the (self-emptied) search box keeps the previous results instead of showing the full catalogue. The X button restores the full listing. | Low–Medium (workaround exists) | Open; product owner to confirm whether the X is the intended way to clear a search |

Full details, steps and evidence are in `docs/defects.md`.

### Other observations (not defects)

- After a search, the search box empties itself, but the page shows "Searched for: <term>" and a result count, so the active search term remains visible. The product owner has not defined further active-filter requirements, so this is recorded for the usability scenarios (S10, TS-29), not as a defect.
- The footer of the live site shows "v2.5 | Built 2026-11-26". The plan treats the live site as a stand-in for release 2.4, so this version difference should be raised with the team when confirming that the live site represents the release.