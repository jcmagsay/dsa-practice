# 2515. Shortest Distance to Target String in a Circular Array

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed circular string array words and a string target. A circular array
means that the array's end connects to the array's beginning.

- Formally, the next element of words[i] is words[(i + 1) % n] and the previous element of
  words[i] is words[(i - 1 + n) % n], where n is the length of words.

Starting from startIndex, you can move to either the next word or the previous word with 1
step at a time.

Return the shortest distance needed to reach the string target. If the string target does not
exist in words, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2515
bun fullcheck 2515
```
