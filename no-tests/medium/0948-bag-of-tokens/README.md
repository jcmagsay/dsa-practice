# 948. Bag of Tokens

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/bag-of-tokens/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You start with an initial power of power, an initial score of 0, and a bag of tokens given as
an integer array tokens, where each tokens[i] denotes the value of tokeni.

Your goal is to maximize the total score by strategically playing these tokens. In one move,
you can play an unplayed token in one of the two ways (but not both for the same token):

- Face-up: If your current power is at least tokens[i], you may play tokeni, losing tokens[i]
  power and gaining 1 score.
- Face-down: If your current score is at least 1, you may play tokeni, gaining tokens[i] power
  and losing 1 score.

Return the maximum possible score you can achieve after playing any number of tokens.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 948
bun fullcheck 948
```
