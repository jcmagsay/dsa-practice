# 1996. The Number of Weak Characters in the Game

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are playing a game that contains multiple characters, and each of the
characters has two main properties: attack and defense. You are given a 2D
integer array properties where properties[i] = [attacki, defensei] represents
the properties of the ith character in the game.

A character is said to be weak if any other character has both attack and
defense levels strictly greater than this character's attack and defense levels.
More formally, a character i is said to be weak if there exists another character
j where attackj > attacki and defensej > defensei.

Return the number of weak characters.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1996
bun fullcheck 1996
```
