# 3147. Taking Maximum Energy From the Mystic Dungeon

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In a mystic dungeon, n magicians are standing in a line. Each magician has an attribute
that gives you energy. Some magicians can give you negative energy, which means taking
energy from you.

You have been cursed in such a way that after absorbing energy from magician i, you will
be instantly transported to magician (i + k). This process will be repeated until you
reach the magician where (i + k) does not exist.

In other words, you will choose a starting point and then teleport with k jumps until you
reach the end of the magicians' sequence, absorbing all the energy during the journey.

You are given an array energy and an integer k. Return the maximum possible energy you can gain.

Note that when you are reach a magician, you must take energy from them, whether it is negative
or positive energy.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3147
bun fullcheck 3147
```
