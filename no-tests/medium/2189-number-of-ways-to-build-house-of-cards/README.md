# 2189. Number of Ways to Build House of Cards

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer n representing the number of playing cards you have. A house of
cards meets the following conditions:

- A house of cards consists of one or more rows of triangles and horizontal cards.
- Triangles are created by leaning two cards against each other.
- One card must be placed horizontally between all adjacent triangles in a row.
- Any triangle on a row higher than the first must be placed on a horizontal card from the
  previous row.
- Each triangle is placed in the leftmost available spot in the row.

Return the number of distinct house of cards you can build using all n cards. Two houses of
cards are considered distinct if there exists a row where the two houses contain a different
number of cards.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2189
bun fullcheck 2189
```
