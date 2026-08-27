# 3037. Find Pattern in Infinite Stream II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a binary array pattern and an object stream of class InfiniteStream
representing a 0-indexed infinite stream of bits.

The class InfiniteStream contains the following function:

- int next(): Reads a single bit (which is either 0 or 1) from the stream and returns it.

Return the first starting index where the pattern matches the bits read from the stream.
For example, if the pattern is [1, 0], the first match is the highlighted part in the
stream [0, 1, 0, 1, ...].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3037
bun fullcheck 3037
```
