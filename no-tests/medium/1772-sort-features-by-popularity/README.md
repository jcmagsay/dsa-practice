# 1772. Sort Features by Popularity

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/sort-features-by-popularity/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string array features where features[i] is a single word that represents
the name of a feature of the latest product you are working on. You have made a survey
where users have reported which features they like. You are given a string array responses,
where each responses[i] is a string containing space-separated words.

The popularity of a feature is the number of responses[i] that contain the feature. You
want to sort the features in non-increasing order by their popularity. If two features
have the same popularity, order them by their original index in features. Notice that
one response could contain the same feature multiple times; this feature is only counted
once in its popularity.

Return the features in sorted order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1772
bun fullcheck 1772
```
