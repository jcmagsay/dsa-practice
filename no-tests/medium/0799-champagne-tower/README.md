# 799. Champagne Tower

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/champagne-tower/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We stack glasses in a pyramid, where the first row has 1 glass, the second row has 2 glasses, and
so on until the 100th row. Each glass holds one cup of champagne.

Then, some champagne is poured into the first glass at the top. When the topmost glass is full,
any excess liquid poured will fall equally to the glass immediately to the left and right of it.
When those glasses become full, any excess champagne will fall equally to the left and right of
those glasses, and so on. (A glass at the bottom row has its excess champagne fall on the
floor.)

For example, after one cup of champagne is poured, the top most glass is full. After two cups
of champagne are poured, the two glasses on the second row are half full. After three cups of
champagne are poured, those two cups become full - there are 3 full glasses total now. After
four cups of champagne are poured, the third row has the middle glass half full, and the two
outside glasses are a quarter full, as pictured below.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 799
bun fullcheck 799
```
