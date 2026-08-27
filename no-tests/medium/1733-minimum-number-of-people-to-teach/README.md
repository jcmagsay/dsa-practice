# 1733. Minimum Number of People to Teach

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-number-of-people-to-teach/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

On a social network consisting of m users and some friendships between users, two users can
communicate with each other if they know a common language.

You are given an integer n, an array languages, and an array friendships where:

- There are n languages numbered 1 through n,
- languages[i] is the set of languages the ith user knows, and
- friendships[i] = [ui, vi] denotes a friendship between the users ui and vi.

You can choose one language and teach it to some users so that all friends can communicate
with each other. Return the minimum number of users you need to teach.

Note that friendships are not transitive, meaning if x is a friend of y and y is a friend of
z, this doesn't guarantee that x is a friend of z.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1733
bun fullcheck 1733
```
