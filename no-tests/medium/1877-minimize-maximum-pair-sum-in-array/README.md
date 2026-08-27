# 1877. Minimize Maximum Pair Sum in Array

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The pair sum of a pair (a,b) is equal to a + b. The maximum pair sum is the largest pair sum
in a list of pairs.

- For example, if we have pairs (1,5), (2,3), and (4,4), the maximum pair sum would be
  max(1+5, 2+3, 4+4) = max(6, 5, 8) = 8.

Given an array nums of even length n, pair up the elements of nums into n / 2 pairs such that:

- Each element of nums is in exactly one pair, and
- The maximum pair sum is minimized.

Return the minimized maximum pair sum after optimally pairing up the elements.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1877
bun fullcheck 1877
```
