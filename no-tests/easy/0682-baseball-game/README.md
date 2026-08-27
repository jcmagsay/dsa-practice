# 682. Baseball Game

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/baseball-game/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are keeping the scores for a baseball game with strange rules. At the beginning of the
game, you start with an empty record.

You are given a list of strings operations, where operations[i] is the ith operation you
must apply to the record and is one of the following:

- An integer x.
  - Record a new score of x.
- '+'.
  - Record a new score that is the sum of the previous two scores.
- 'D'.
  - Record a new score that is the double of the previous score.
- 'C'.
  - Invalidate the previous score, removing it from the record.

Return the sum of all the scores on the record after applying all the operations.

The test cases are generated such that the answer and all intermediate calculations fit in a
32-bit integer and that all operations are valid.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 682
bun fullcheck 682
```
