# 2171. Removing Minimum Number of Magic Beans

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/removing-minimum-number-of-magic-beans/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of positive integers beans, where each integer represents the number
of magic beans found in a particular magic bag.

Remove any number of beans (possibly none) from each bag such that the number of beans in
each remaining non-empty bag (still containing at least one bean) is equal. Once a bean
has been removed from a bag, you are not allowed to return it to any of the bags.

Return the minimum number of magic beans that you have to remove.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2171
bun fullcheck 2171
```
