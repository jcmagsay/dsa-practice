# 1547. Minimum Cost to Cut a Stick

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a wooden stick of length n units. The stick is labelled from 0 to n. For example, a
stick of length 6 is labelled as follows.

Given an integer array cuts where cuts[i] denotes a position you should perform a cut at.

You should perform the cuts in order, you can change the order of the cuts as you wish.

The cost of one cut is the length of the stick to be cut, the total cost is the sum of costs
of all cuts. When you cut a stick, it will be split into two smaller sticks (i.e. the sum of
their lengths is the length of the stick before the cut). Please refer to the first example
for a better explanation.

Return the minimum total cost of the cuts.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1547
bun fullcheck 1547
```
