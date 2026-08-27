# 825. Friends Of Appropriate Ages

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/friends-of-appropriate-ages/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There are n persons on a social media website. You are given an integer array ages where ages[i]
is the age of the ith person.

A Person x will not send a friend request to a person y (x != y) if any of the following
conditions is true:

- age[y] <= 0.5 * age[x] + 7
- age[y] > age[x]
- age[y] > 100 && age[x] < 100

Otherwise, x will send a friend request to y.

Note that if x sends a request to y, y will not necessarily send a request to x. Also, a person
will not send a friend request to themself.

Return the total number of friend requests made.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 825
bun fullcheck 825
```
