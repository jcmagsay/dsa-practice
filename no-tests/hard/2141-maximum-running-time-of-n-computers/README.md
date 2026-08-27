# 2141. Maximum Running Time of N Computers

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/maximum-running-time-of-n-computers/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have n computers. You are given the integer n and a 0-indexed integer array batteries
where the ith battery can run a computer for batteries[i] minutes. You are interested in
running all n computers simultaneously using the given batteries.

Initially, you can insert at most one battery into each computer. After that and at any
integer time moment, you can remove a battery from a computer and insert another battery
any number of times. The inserted battery can be a totally new battery or a battery from
another computer. You may assume that the removing and inserting processes take no time.

Note that the batteries cannot be recharged.

Return the maximum number of minutes you can run all the n computers simultaneously.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2141
bun fullcheck 2141
```
