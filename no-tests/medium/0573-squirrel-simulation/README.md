# 573. Squirrel Simulation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/squirrel-simulation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two integers height and width representing a garden of size height x width.
You are also given:

- an array tree where tree = [treer, treec] is the position of the tree in the garden,
- an array squirrel where squirrel = [squirrelr, squirrelc] is the position of the squirrel
  in the garden,
- and an array nuts where nuts[i] = [nutir, nutic] is the position of the ith nut in the garden.

The squirrel can only take at most one nut at one time and can move in four directions: up, down,
left, and right, to the adjacent cell.

Return the minimal distance for the squirrel to collect all the nuts and put them under the tree
one by one.

The distance is the number of moves.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 573
bun fullcheck 573
```
