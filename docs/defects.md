# Defects – Toolshop Release 2.4

**Environment:** https://practicesoftwaretesting.com/ (live site, stand-in for release 2.4; footer shows v2.5, built 2026-11-26)  
**Browser:** Chromium (Playwright), one worker  
**Tester:** Nicole Nyagah

| ID | Scenario | Title | Severity | Status |
|---|---|---|---|---|
| DEF-01 | TS-10 | Searching with an empty box keeps the previous results | Low–Medium | Open |

---

## DEF-01: Searching with an empty box keeps the previous results

- **Scenario:** TS-10 – Clear the search field
- **Date found:** 12 December 2026
- **Severity:** Low–Medium (a workaround exists)
- **Status:** Open – awaiting product owner confirmation of the intended behaviour

### Steps to reproduce

1. Open https://practicesoftwaretesting.com/ and wait for the product list to load.
2. In the Search box, search for "Combination Pliers". The list shrinks to one product and the search box empties itself.
3. With the box empty, click **Search**.

### Expected result

The full catalogue is displayed.  
Source: product owner's confirmed requirement that an empty search displays the full catalogue.

### Actual result

The list stays on "Combination Pliers". The page still shows "Searched for: Combination Pliers" and "1 product found". Clicking the **X** button, which sits between the search box and the Search button, restores the full product listing.

### Workaround

Click the **X** button next to the Search button. This is checked by the automated test TS-10b.

### Impact

A shopper who clears a search by clicking Search with an empty box stays on the old results and may think the catalogue only contains that product. Shoppers who find the X can recover, so the impact is limited.

### Evidence

- `screenshots/DEF-01-empty-search-keeps-results.png` – one product still shown after searching with an empty box
- `screenshots/DEF-01-x-restores-list.png` – full listing after clicking X
- Automated reproduction: `tests/ui/search-input.spec.ts`, test "TS-10", marked with `test.fail()` so the suite stays green. Its failure output shows the list staying on "Combination Pliers" instead of returning the catalogue's other products.
- Automated workaround check: `tests/ui/search-input.spec.ts`, test "TS-10b".

### Notes for the product owner

Please confirm whether the X is the intended way to clear a search, or whether clicking Search with an empty box should also restore the full catalogue, as the confirmed requirement states.

### Not yet checked

- Whether a network request is sent when Search is clicked with an empty box.
- Behaviour in browsers other than Chromium.