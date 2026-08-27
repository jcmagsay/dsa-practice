# 2582. Pass the Pillow

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/pass-the-pillow/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n people standing in a line labeled from 1 to n. The first person in the line is
holding a pillow initially. Every second, the person holding the pillow passes it to the
next person standing in the line. Once the pillow reaches the end of the line, the direction
changes, and people continue passing the pillow in the opposite direction.

- For example, once the pillow reaches the nth person they pass it to the n - 1th person,
  then to the n - 2th person and so on.

Given the two positive integers n and time, return the index of the person holding the pillow
after time seconds.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2582
bun fullcheck 2582
```
