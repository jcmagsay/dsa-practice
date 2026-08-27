# 1847. Closest Room

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/closest-room/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

There is a hotel with n rooms. The rooms are represented by a 2D integer array rooms where
rooms[i] = [roomIdi, sizei] denotes that there is a room with room number roomIdi and size
equal to sizei. Each roomIdi is guaranteed to be unique.

You are also given k queries in a 2D array queries where queries[j] = [preferredj, minSizej].
The answer to the jth query is the room number id of a room such that:

- The room has a size of at least minSizej, and
- abs(id - preferredj) is minimized, where abs(x) is the absolute value of x.

If there is a tie in the absolute difference, then use the room with the smallest such id.
If there is no such room, the answer is -1.

Return an array answer of length k where answer[j] contains the answer to the jth query.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1847
bun fullcheck 1847
```
