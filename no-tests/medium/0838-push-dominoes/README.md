# 838. Push Dominoes

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/push-dominoes/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n dominoes in a line, and we place each domino vertically upright. In the beginning,
we simultaneously push some of the dominoes either to the left or to the right.

After each second, each domino that is falling to the left pushes the adjacent domino on the
left. Similarly, the dominoes falling to the right push their adjacent dominoes standing on
the right.

When a vertical domino has dominoes falling on it from both sides, it stays still due to the
balance of the forces.

For the purposes of this question, we will consider that a falling domino expends no additional
force to a falling or already fallen domino.

You are given a string dominoes representing the initial state where:

- dominoes[i] = 'L', if the ith domino has been pushed to the left,
- dominoes[i] = 'R', if the ith domino has been pushed to the right, and
- dominoes[i] = '.', if the ith domino has not been pushed.

Return a string representing the final state.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 838
bun fullcheck 838
```
