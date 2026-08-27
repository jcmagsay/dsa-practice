# 3019. Number of Changing Keys

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/number-of-changing-keys/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a 0-indexed string s typed by a user. Changing a key is defined as using a key
different from the last used key. For example, s = "ab" has a change of a key while s = "bBBb"
does not have any.

Return the number of times the user had to change the key.

Note: Modifiers like shift or caps lock won't be counted in changing the key that is if a user
typed the letter 'a' and then the letter 'A' then it will not be considered as a changing of key.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3019
bun fullcheck 3019
```
