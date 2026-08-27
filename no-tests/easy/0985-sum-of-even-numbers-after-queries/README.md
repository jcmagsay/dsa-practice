# 985. Sum of Even Numbers After Queries

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/sum-of-even-numbers-after-queries/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We have an array A of integers, and an array queries of queries.

For the i-th query val = queries[i][0], index = queries[i][1],
we add val to A[index]. Then, the answer to the i-th query
is the sum of the even values of A.

(Here, the given index = queries[i][1] is a 0-based index, and
each query permanently modifies the array A.)

Return the answer to all queries. Your answer array should
have answer[i] as the answer to the i-th query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 985
bun fullcheck 985
```
