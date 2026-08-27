# 528. Random Pick with Weight

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/random-pick-with-weight/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed array of positive integers w where w[i] describes the
weight of the ith index.

You need to implement the function pickIndex(), which randomly picks an index in
the range [0, w.length - 1] (inclusive) and returns it. The probability of picking
an index i is w[i] / sum(w).

For example, if w = [1, 3], the probability of picking index 0 is 1 / (1 + 3) = 0.25
(i.e., 25%), and the probability of picking index 1 is 3 / (1 + 3) = 0.75 (i.e., 75%).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 528
bun fullcheck 528
```
