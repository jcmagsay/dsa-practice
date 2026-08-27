# 2899. Last Visited Integers

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/last-visited-integers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an integer array nums where nums[i] is either a positive integer or -1. We need to find
for each -1 the respective positive integer, which we call the last visited integer.

To achieve this goal, let's define two empty arrays: seen and ans.

Start iterating from the beginning of the array nums.

- If a positive integer is encountered, prepend it to the front of seen.
- If -1 is encountered, let k be the number of consecutive -1s seen so far (including the
  current -1),
  - If k is less than or equal to the length of seen, append the k-th element of seen to ans.
  - If k is strictly greater than the length of seen, append -1 to ans.

Return the array ans.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2899
bun fullcheck 2899
```
