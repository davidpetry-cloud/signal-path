# Button

A 44px-tall action button. **Primary** (`signal`) at most once per view, for the thing the page exists for; everything else is **quiet**.

Consumer provides: `children` (a verb first, sentence case: "Book session", "Bounce mix"); `variant` (`primary` | `quiet`); any native button props (`onClick`, `disabled`, `type`).

- Do: pair a disabled button with the reason in nearby text.
- Don't: put two primaries in one view, or use `clip` red for a normal action.
