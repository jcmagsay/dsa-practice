# 1773. Count Items Matching a Rule

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/count-items-matching-a-rule/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array items, where each items[i] = [typei, colori, namei] describes the type,
color, and name of the ith item. You are also given a rule represented by two strings,
ruleKey and ruleValue.

The ith item is said to match the rule if one of the following is true:

- ruleKey == "type" and ruleValue == typei.
- ruleKey == "color" and ruleValue == colori.
- ruleKey == "name" and ruleValue == namei.

Return the number of items that match the given rule.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1773
bun fullcheck 1773
```
