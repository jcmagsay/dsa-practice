# 1823. Find the Winner of the Circular Game

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-the-winner-of-the-circular-game/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n friends that are playing a game. The friends are sitting in a circle and are
numbered from 1 to n in clockwise order. More formally, moving clockwise from the ith
friend brings you to the (i+1)th friend for 1 <= i < n, and moving clockwise from the
nth friend brings you to the 1st friend.

The rules of the game are as follows:

1. Start at the 1st friend.
2. Count the next k friends in the clockwise direction including the friend you started at.
   The counting wraps around the circle and may count some friends more than once.
3. The last friend you counted leaves the circle and loses the game.
4. If there is still more than one friend in the circle, go back to step 2 starting from the
   friend immediately clockwise of the friend who just lost and repeat.
5. Else, the last friend in the circle wins the game.

Given the number of friends, n, and an integer k, return the winner of the game.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1823
bun fullcheck 1823
```
