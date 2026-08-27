# 2409. Count Days Spent Together

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/count-days-spent-together/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob are traveling to Rome for separate business meetings.

You are given 4 strings arriveAlice, leaveAlice, arriveBob, and leaveBob. Alice will be in
the city from the dates arriveAlice to leaveAlice (inclusive), while Bob will be in the city
from the dates arriveBob to leaveBob (inclusive). Each will be a 5-character string in the
format "MM-DD", corresponding to the month and day of the date.

Return the total number of days that Alice and Bob are in Rome together.

You can assume that all dates occur in the same calendar year, which is not a leap year. Note
that the number of days per month can be represented as: [31, 28, 31, 30, 31, 30, 31, 31, 30,
31, 30, 31].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2409
bun fullcheck 2409
```
