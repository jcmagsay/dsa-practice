# 777. Swap Adjacent in LR String

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/swap-adjacent-in-lr-string/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In a string composed of 'L', 'R', and 'X' characters, like "RXXLRXRXL", a move consists of either
replacing one occurrence of "XL" with "LX", or replacing one occurrence of "RX" with "XR". Given
the starting string start and the ending string result, return True if and only if there exists
a sequence of moves to transform start to result.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 777
bun fullcheck 777
```
