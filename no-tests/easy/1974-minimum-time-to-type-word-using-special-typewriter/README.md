# 1974. Minimum Time to Type Word Using Special Typewriter

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a special typewriter with lowercase English letters 'a' to 'z' arranged in a circle
with a pointer. A character can only be typed if the pointer is pointing to that character.
The pointer is initially pointing to the character 'a'.

Each second, you may perform one of the following operations:

- Move the pointer one character counterclockwise or clockwise.
- Type the character the pointer is currently on.

Given a string word, return the minimum number of seconds to type out the characters in word.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1974
bun fullcheck 1974
```
