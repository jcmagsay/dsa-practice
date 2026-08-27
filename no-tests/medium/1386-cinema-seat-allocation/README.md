# 1386. Cinema Seat Allocation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/cinema-seat-allocation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A cinema has n rows of seats, numbered from 1 to n and there are ten seats in each row, labelled
from 1 to 10 as shown in the figure above.

Given the array reservedSeats containing the numbers of seats already reserved, for example,
reservedSeats[i] = [3,8] means the seat located in row 3 and labelled with 8 is already reserved.

Return the maximum number of four-person groups you can assign on the cinema seats. A four-person
group occupies four adjacent seats in one single row. Seats across an aisle (such as [3,3] and
[3,4]) are not considered to be adjacent, but there is an exceptional case on which an aisle
split a four-person group, in that case, the aisle split a four-person group in the middle, which
means to have two people on each side.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1386
bun fullcheck 1386
```
