# 2113. Elements in Array After Removing and Replacing Elements

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/elements-in-array-after-removing-and-replacing-elements/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. Initially on minute 0, the array is unchanged.
Every minute, the leftmost element in nums is removed until no elements remain. Then, every
minute, one element is appended to the end of nums, in the order they were removed in, until
the original array is restored. This process repeats indefinitely.

- For example, the array [0,1,2] would change as follows: [0,1,2] → [1,2] → [2] → [] → [0] →
  [0,1] → [0,1,2] → [1,2] → [2] → [] → [0] → [0,1] → [0,1,2] → ...

You are also given a 2D integer array queries of size n where queries[j] = [timej, indexj].
The answer to the jth query is:

- nums[indexj] if indexj < nums.length at minute timej
- -1 if indexj >= nums.length at minute timej

Return an integer array ans of size n where ans[j] is the answer to the jth query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2113
bun fullcheck 2113
```
