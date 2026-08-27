# 1125. Smallest Sufficient Team

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/smallest-sufficient-team/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In a project, you have a list of required skills reqSkills, and a list of people. The ith
person people[i] contains a list of skills that the person has.

Consider a sufficient team: a set of people such that for every required skill in reqSkills,
there is at least one person in the team who has that skill. We can represent these teams by
the index of each person.

For example, team = [0, 1, 3] represents the people with skills people[0], people[1], and
people[3].

Return any sufficient team of the smallest possible size, represented by the index of each
person. You may return the answer in any order.

It is guaranteed an answer exists.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1125
bun fullcheck 1125
```
