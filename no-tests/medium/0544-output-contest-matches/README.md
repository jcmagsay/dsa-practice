# 544. Output Contest Matches

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/output-contest-matches/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

During the NBA playoffs, we always set the rather strong team to play with the rather weak
team, like making the rank 1 team play with the rank nth team, which is a good strategy to
make the contest more interesting.

Given n teams, return their final contest matches in the form of a string.

The n teams are labeled from 1 to n, which represents their initial rank (i.e., Rank 1 is
the strongest team and Rank n is the weakest team).

We will use parentheses '(', and ')' and commas ',' to represent the contest team pairing.
We use the parentheses for pairing and the commas for partition. During the pairing process
in each round, you always need to follow the strategy of making the rather strong one pair
with the rather weak one.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 544
bun fullcheck 544
```
