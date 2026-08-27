# 997. Find the Town Judge

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/find-the-town-judge/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In a town, there are n people labeled from 1 to n. There is a rumor that one of these
people is secretly the town judge.

If the town judge exists, then:

- The town judge trusts nobody.
- Everybody (except for the town judge) trusts the town judge.
- There is exactly one person that satisfies properties 1 and 2.

You are given an array trust where trust[i] = [ai, bi] representing that the person labeled
ai trusts the person labeled bi.

Return the label of the town judge if the town judge exists and can be identified, or return
-1 otherwise.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 997
bun fullcheck 997
```
