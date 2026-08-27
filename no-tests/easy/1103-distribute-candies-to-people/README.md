# 1103. Distribute Candies to People

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/distribute-candies-to-people/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We distribute some number of `candies`, to a row of `n = num_people`
people in the following way:

We then give 1 candy to the first person, 2 candies to the second
person, and so on until we give `n` candies to the last person.

Then, we go back to the start of the row, giving `n + 1` candies to
the first person, `n + 2` candies to the second person, and so on
until we give `2 * n` candies to the last person.

This process repeats (with us giving one more candy each time,
and moving to the start of the row after we reach the end) until
we run out of candies. The last person will receive all of our
remaining candies (not necessarily one more than the previous gift).

Return an array (of length `num_people` and sum `candies`) that
represents the final distribution of candies.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1103
bun fullcheck 1103
```
