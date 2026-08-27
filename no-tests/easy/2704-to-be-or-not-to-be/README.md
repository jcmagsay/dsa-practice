# 2704. To Be Or Not To Be

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/to-be-or-not-to-be/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Write a function expect that helps developers test their code. It should take in any
value val and return an object with the following two functions.

- toBe(val) accepts another value and returns true if the two values === each other.
  If they are not equal, it should throw an error "Not Equal".
- notToBe(val) accepts another value and returns true if the two values !== each
  other. If they are equal, it should throw an error "Equal".

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2704
bun fullcheck 2704
```
