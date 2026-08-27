# 3433. Count Mentions Per User

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/count-mentions-per-user/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an integer numberOfUsers representing the total number of users and an
array events of size n x 3.

Each events[i] can be either of the following two types:

1. Message Event: ["MESSAGE", "timestampi", "mentions_stringi"]

- This event indicates that a set of users was mentioned in a message at timestampi.
- The mentions_stringi string can contain one of the following tokens:
  - id<number>: where <number> is an integer in range [0,numberOfUsers - 1]. There can
    be multiple ids separated by a single whitespace and may contain duplicates. This
    can mention even the offline users.
  - ALL: mentions all users.
  - HERE: mentions all online users.

2. Offline Event: ["OFFLINE", "timestampi", "idi"]

- This event indicates that the user idi had become offline at timestampi for 60 time units.
  The user will automatically be online again at time timestampi + 60.

Return an array mentions where mentions[i] represents the number of mentions the user with
id i has across all MESSAGE events.

All users are initially online, and if a user goes offline or comes back online, their status
change is processed before handling any message event that occurs at the same timestamp.

Note that a user can be mentioned multiple times in a single message event, and each mention
should be counted separately.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3433
bun fullcheck 3433
```
