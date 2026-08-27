# 2500. Delete Greatest Value in Each Row

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/delete-greatest-value-in-each-row/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an m x n matrix grid consisting of positive integers.

Perform the following operation until grid becomes empty:

- Delete the element with the greatest value from each row. If multiple such elements exist,
  delete any of them.
- Add the maximum of deleted elements to the answer.

Note that the number of columns decreases by one after each operation.

Return the answer after performing the operations described above.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2500
bun fullcheck 2500
```
