# 2216. Minimum Deletions to Make Array Beautiful

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed integer array nums. The array nums is beautiful if:

- nums.length is even.
- nums[i] != nums[i + 1] for all i % 2 == 0.

Note that an empty array is considered beautiful.

You can delete any number of elements from nums. When you delete an element, all the elements
to the right of the deleted element will be shifted one unit to the left to fill the gap
created and all the elements to the left of the deleted element will remain unchanged.

Return the minimum number of elements to delete from nums to make it beautiful.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2216
bun fullcheck 2216
```
