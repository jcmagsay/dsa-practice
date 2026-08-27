# 1101. The Earliest Moment When Everyone Become Friends

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n people in a social group labeled from 0 to n - 1. You are given an array logs
where logs[i] = [timestampi, xi, yi] indicates that xi and yi will be friends at the time
timestampi.

Friendship is symmetric. That means if a is friends with b, then b is friends with a.
Also, person a is acquainted with a person b if a is friends with b, or a is a friend
of someone acquainted with b.

Return the earliest time for which every person became acquainted with every other person.
If there is no such earliest time, return -1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1101
bun fullcheck 1101
```
