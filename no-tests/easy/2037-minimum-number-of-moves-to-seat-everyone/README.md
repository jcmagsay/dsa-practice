# 2037. Minimum Number of Moves to Seat Everyone

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n availabe seats and n students standing in a room. You are given an array
seats of length n, where seats[i] is the position of the ith seat. You are also given
the array students of length n, where students[j] is the position of the jth student.

You may perform the following move any number of times:

- Increase or decrease the position of the ith student by 1 (i.e., moving the ith
  student from position x to x + 1 or x - 1)

Return the minimum number of moves required to move each student to a seat such that
no two students are in the same seat.

Note that there may be multiple seats or students in the same position at the beginning.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2037
bun fullcheck 2037
```
