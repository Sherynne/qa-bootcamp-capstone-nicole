**Recommendation: Hold.**

*Based on testing the live Toolshop site and API, used as a stand-in for release 2.4. Results are conditional on the live site matching the release.*

## Summary

I recommend holding the release. I ran 7 of my 33 planned scenarios. Six passed and one failed with a low-to-medium defect. The hold is not because of that defect. It is because the highest-risk areas, price filtering and sorting, have no test evidence at all, and my own release criteria do not allow shipping with high-priority scenarios untested.

## Release criteria compared with my results

My criteria are in Section 7 of [`docs/test-plan.md`](docs/test-plan.md).

- **Ship: not met.** It needs all high-priority scenarios executed and passed. I have run 7 of 33 (see Section 8 of the plan). Price filtering, sorting, combined filters, special characters, pagination and performance have not been run. The live site's footer shows v2.5, so I cannot confirm it is release 2.4. Several product-owner questions in Section 3 of the plan are still open (A1 to A5, A7, A8, A10, A11).
- **Ship with known risks: not met.** It needs all high-priority scenarios to pass and the product owner to accept the remaining risks. Most of my high-priority scenarios have not been run, and I have not yet asked the product owner to accept any risk.
- **Hold: met.** My plan says to hold when high-priority scenarios remain untested and their risks cannot be accepted, and when there is not enough confidence that the live site represents release 2.4. Both are true today.

## Evidence

**What passed (6 scenarios):**

- TS-06 exact search, TS-07 partial search, TS-08 uppercase search, TS-09 a search with no matches, and TS-31 spaces around a search term. These are UI tests in [`tests/ui/search.spec.ts`](tests/ui/search.spec.ts), [`tests/ui/search-partial.spec.ts`](tests/ui/search-partial.spec.ts) and [`tests/ui/search-input.spec.ts`](tests/ui/search-input.spec.ts). Screenshots: [`TS-06`](screenshots/TS-06-search-success.png), [`TS-07`](screenshots/TS-07-partial-search.png), [`TS-08`](screenshots/TS-08-case-insensitive.png), [`TS-09`](screenshots/TS-09-no-results.png), [`TS-31`](screenshots/TS-31-spaces.png).
- TS-12 filtering by category, an API test in [`tests/api/category-filter.spec.ts`](tests/api/category-filter.spec.ts). Evidence: terminal output in [`screenshots/evidence-TS-12.txt`](screenshots/evidence-TS-12.txt).
- These results are recorded in Section 8 of the plan. Each used one search term or one category, so they show the behaviour works for that case, not for every product.

**What failed (1 scenario):**

- TS-10, clearing the search. After a search, clicking Search with the emptied search box keeps the previous results instead of showing the full catalogue. Only the X button restores it. The product owner's confirmed requirement is that an empty search shows the full catalogue.
- I reproduced it by hand and recorded it as DEF-01 in [`docs/defects.md`](docs/defects.md). Screenshots: [`empty search keeps results`](screenshots/DEF-01-empty-search-keeps-results.png) and [`X restores the list`](screenshots/DEF-01-x-restores-list.png). The automated test is `TS-10` in [`tests/ui/search-input.spec.ts`](tests/ui/search-input.spec.ts), marked `test.fail()`, and `TS-10b` in the same file checks the X button.
- I rated DEF-01 low to medium. This is my judgment: a workaround exists (the X button) and search still returns correct products, so it does not meet my plan's Hold conditions for missing or irrelevant search results.

**Automated suite:** the full suite runs in CI on `main` with one worker and is green.

**What I have not tested** (listed as skipped in Section 9 of the plan): price filtering (TS-01 to TS-05), sorting (TS-16 to TS-19), combined filters (TS-21 to TS-23), special characters and long input (TS-32, TS-33), pagination (TS-26, TS-27), performance (TS-28), and whether the UI and API agree (TS-24).

## The biggest risk that remains

Price filtering. It is ranked first in the risk table in Section 4 of the plan, and I have no evidence either way. If it returns products outside the selected range, shoppers see items outside their budget, which my plan treats as a reason to hold. I deferred it because I had not confirmed which endpoint the price slider uses (see "Automation approach" in the plan), and a test built on a guess would be unreliable.

## Environment limits on this recommendation

- **Release version.** The live site's footer shows "v2.5 | Built 2026-11-26", while my plan is for release 2.4. I have not been able to confirm which release the live site represents.
- **Site load.** In one run with four parallel workers, four UI tests timed out because the live site was slow. They passed with one worker, so the suite is set to run with one worker. This is recorded in Section 6 of the plan.

## What would change my mind

- If price filtering, sorting and the combined filters all pass, and the product owner decides how DEF-01 should be handled, I would move to **ship with known risks**, provided the product owner accepts the remaining risks.
- If the product owner says the X button is the intended way to clear a search, DEF-01 stops being a defect and becomes a usability note.
- If the team cannot confirm that the live site is release 2.4, my recommendation stays conditional.
- If price filtering or sorting shows wrong products or prices, I would keep the hold.

## Decisions I need from the product owner

1. Is the X button the intended way to clear a search, or should Search with an empty box also restore the full catalogue? (DEF-01)
2. Does the live site represent release 2.4, given that its footer shows v2.5?
3. Should price filtering accept a minimum only or a maximum only, and what should happen when the minimum is higher than the maximum? (A4, A5)
4. Should selecting a parent category include its sub-categories? (A2)

