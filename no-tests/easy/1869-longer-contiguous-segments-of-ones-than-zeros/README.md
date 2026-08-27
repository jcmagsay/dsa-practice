# 1869. Longer Contiguous Segments of Ones than Zeros

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a binary string s, return true if the longest contiguous segment of 1's is strictly
longer than the longest contiguous segment of 0's in s, or return false otherwise.

- For example, in s = "110100010" the longest continuous segment of 1s has length 2, and the
  longest continuous segment of 0s has length 3.

Note that if there are no 0's, then the longest continuous segment of 0's is considered to
have a length 0. The same applies if there is no 1's.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1869
bun fullcheck 1869
```
