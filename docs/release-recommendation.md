**Recommendation: Hold.**

*Draft, part 1. Based on testing the live Toolshop site and API, used as a stand-in for release 2.4.*

## Release criteria compared with my results

My criteria are in Section 7 of `docs/test-plan.md`.

- **Ship: not met.** It needs all high-priority scenarios executed and passed. I have run 7 of 33 scenarios. Price filtering, sorting, combined search/category/price filters, special characters, pagination and performance have not been run. I also cannot confirm that the live site is release 2.4, because its footer shows v2.5, and several assumptions in my plan (for example A1 to A5, A7, A8, A10 and A11) are still unanswered by the product owner.
- **Ship with known risks: not met.** It needs every critical journey and high-priority scenario to pass, and the product owner to accept the remaining risks. Most of my high-priority scenarios have not been run, and no risk has been accepted by the product owner.
- **Hold: met.** My plan says to hold when high-priority scenarios remain untested and their risks cannot be accepted, and when there is not enough confidence that the live site represents release 2.4. Both are true today.

## Evidence

**What passed (6 of 7 scenarios run):**

- TS-06 exact product-name search, TS-07 partial search, TS-08 uppercase search, TS-09 a search with no matches, and TS-31 spaces around a search term (all UI, automated).
- TS-12 filtering by category (API, automated).
- Each of these used one search term or one category, so they show the behaviour works for that case, not for every product.

**What failed (1 scenario):**

- TS-10, clearing the search. After a search, clicking Search with the emptied search box keeps the previous results instead of showing the full catalogue. Only the X button restores it. I confirmed this by hand and recorded it as DEF-01 in `docs/defects.md`.
- I rated DEF-01 low to medium, because a workaround exists. It would not block a release on its own.

**What I have not tested:**

- Price filtering (TS-01 to TS-05), sorting (TS-16 to TS-19), combined filters (TS-21 to TS-23), special characters and long input (TS-32, TS-33), pagination (TS-26, TS-27), performance (TS-28), and whether the UI and API agree (TS-24).

My hold comes from what is untested, not from DEF-01.

## The biggest risk that remains

Price filtering. It is ranked first in my risk table, and I have no evidence either way. If it returns products outside the selected range, shoppers see items outside their budget, which my plan treats as a reason to hold. I deferred it because I had not confirmed which endpoint the price slider uses, and a test built on a guess would be unreliable.

## What would change my mind

- If price filtering, sorting and the combined filters all pass, and the product owner decides how DEF-01 should be handled, I would move to **ship with known risks**, provided the product owner accepts the remaining risks.
- If the product owner says the X button is the intended way to clear a search, DEF-01 stops being a defect and becomes a usability note.
- If the team cannot confirm that the live site is release 2.4, my recommendation stays conditional.
- If any of the untested areas, especially price filtering, shows wrong products or prices, I would keep the hold.

