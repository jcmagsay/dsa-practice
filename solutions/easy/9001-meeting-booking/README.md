# 9001. Meeting Booking

- Difficulty: **Easy**
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a calendar and a proposed meeting, return a new calendar containing
all existing meetings plus the proposed meeting. If the proposed meeting
overlaps any existing meeting, return null.

Meetings that touch at a start or end time do not overlap. Leave the original
calendar untouched. The returned calendar can list meetings in any order.

## Input constraints

- All meetings occur on the same day.
- `start` and `end` are integer minutes after midnight, with `start < end`.
- The calendar can be empty or unsorted.

## Examples and test coverage

### Lite · core behavior

- **fits between two meetings with both endpoints touching**
  - Input: `[[{"title":"Planning","start":540,"end":600},{"title":"Review","start":660,"end":720}],{"title":"Interview prep","start":600,"end":660}]`
  - Expected: `[{"title":"Planning","start":540,"end":600},{"title":"Interview prep","start":600,"end":660},{"title":"Review","start":660,"end":720}]`
- **books the first meeting in an empty calendar**
  - Input: `[[],{"title":"Planning","start":540,"end":600}]`
  - Expected: `[{"title":"Planning","start":540,"end":600}]`
- **books a meeting before the existing schedule**
  - Input: `[[{"title":"Review","start":660,"end":720}],{"title":"Planning","start":540,"end":600}]`
  - Expected: `[{"title":"Planning","start":540,"end":600},{"title":"Review","start":660,"end":720}]`
- **rejects a meeting that starts during an existing meeting**
  - Input: `[[{"title":"Planning","start":540,"end":600}],{"title":"Proposed","start":580,"end":620}]`
  - Expected: `null`
- **rejects a meeting that ends during an existing meeting**
  - Input: `[[{"title":"Review","start":660,"end":720}],{"title":"Proposed","start":630,"end":690}]`
  - Expected: `null`

### Hard · edge and outlier behavior

- **rejects a proposal fully inside an existing meeting**
  - Input: `[[{"title":"Planning","start":540,"end":600}],{"title":"Proposed","start":550,"end":570}]`
  - Expected: `null`
- **rejects a proposal that fully covers an existing meeting**
  - Input: `[[{"title":"Planning","start":540,"end":600}],{"title":"Proposed","start":530,"end":610}]`
  - Expected: `null`
- **rejects identical times even with a different title**
  - Input: `[[{"title":"Planning","start":540,"end":600}],{"title":"Proposed","start":540,"end":600}]`
  - Expected: `null`
- **checks later entries in an unsorted calendar for conflicts**
  - Input: `[[{"title":"Review","start":660,"end":720},{"title":"Planning","start":540,"end":600}],{"title":"Proposed","start":599,"end":600}]`
  - Expected: `null`
- **preserves an unsorted calendar when adding a meeting with a reused title**
  - Input: `[[{"title":"Review","start":660,"end":720},{"title":"Planning","start":540,"end":600}],{"title":"Planning","start":720,"end":721}]`
  - Expected: `[{"title":"Review","start":660,"end":720},{"title":"Planning","start":540,"end":600},{"title":"Planning","start":720,"end":721}]`

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 9001
bun hard 9001
```
