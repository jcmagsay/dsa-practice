# 649. Dota2 Senate

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/dota2-senate/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In the world of Dota2, there are two parties: the Radiant and the Dire.

The Dota2 senate consists of senators coming from two parties. Now the Senate wants
to decide on a change in the Dota2 game. The voting for this change is a round-based
procedure. In each round, each senator can exercise one of the two rights:

- Ban one senator's right: A senator can make another senator lose all his rights in
  this and all the following rounds.
- Announce the victory: If this senator found the senators who still have rights to
  vote are all from the same party, he can announce the victory and decide on the
  change in the game.

Given a string senate representing each senator's party belonging. The character 'R'
and 'D' represent the Radiant party and the Dire party. Then if there are n senators,
the size of the given string will be n.

The round-based procedure starts from the first senator to the last senator in the
given order. This procedure will last until the end of voting. All the senators who
have lost their rights will be skipped during the procedure.

Suppose every senator is smart enough and will play the best strategy for his own
party. Predict which party will finally announce the victory and change the Dota2
game. The output should be "Radiant" or "Dire".

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 649
bun fullcheck 649
```
