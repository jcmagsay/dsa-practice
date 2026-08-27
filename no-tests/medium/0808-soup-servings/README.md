# 808. Soup Servings

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/soup-servings/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are two types of soup: type A and type B. Initially, we have n ml of each type of soup.
There are four kinds of operations:

1. Serve 100 ml of soup A and 0 ml of soup B,
2. Serve 75 ml of soup A and 25 ml of soup B,
3. Serve 50 ml of soup A and 50 ml of soup B, and
4. Serve 25 ml of soup A and 75 ml of soup B.

When we serve some soup, we give it to someone, and we no longer have it. Each turn, we will
choose from the four operations with an equal probability 0.25. If the remaining volume of
soup is not enough to complete the operation, we will serve as much as possible. We stop once
we no longer have some quantity of both types of soup.

Note that we do not have an operation where all 100 ml's of soup B are used first.

Return the probability that soup A will be empty first, plus half the probability that A and B
become empty at the same time. Answers within 10-5 of the actual answer will be accepted.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 808
bun fullcheck 808
```
