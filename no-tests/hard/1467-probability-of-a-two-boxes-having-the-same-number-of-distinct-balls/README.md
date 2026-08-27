# 1467. Probability of a Two Boxes Having The Same Number of Distinct Balls

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given 2n balls of k distinct colors. You will be given an integer array balls of size k where
balls[i] is the number of balls of color i.

All the balls will be shuffled uniformly at random, then we will distribute the first n balls to
the first box and the remaining n balls to the other box (Please read the explanation of the
second example carefully).

Please note that the two boxes are considered different. For example, if we have two balls of
colors a and b, and two boxes [] and (), then the distribution [a] (b) is considered different
than the distribution [b] (a) (Please read the explanation of the first example carefully).

Return the probability that the two boxes have the same number of distinct balls. Answers
within 10-5 of the actual value will be accepted as correct.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1467
bun fullcheck 1467
```
