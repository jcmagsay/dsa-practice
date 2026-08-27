# 888. Fair Candy Swap

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/fair-candy-swap/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob have a different total number of candies. You are given two integer arrays
aliceSizes and bobSizes where aliceSizes[i] is the number of candies of the ith box of
candy that Alice has and bobSizes[j] is the number of candies of the jth box of candy
that Bob has.

Since they are friends, they would like to exchange one candy box each so that after the
exchange, they both have the same total amount of candy. The total amount of candy a
person has is the sum of the number of candies in each box they have.

Return an integer array answer where answer[0] is the number of candies in the box that
Alice must exchange, and answer[1] is the number of candies in the box that Bob must
exchange. If there are multiple answers, you may return any one of them. It is guaranteed
that at least one answer exists.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 888
bun fullcheck 888
```
