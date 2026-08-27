# 2755. Deep Merge of Two Objects

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/deep-merge-of-two-objects/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two values obj1 and obj2, return a deepmerged value.

Values should be deepmerged according to these rules:

- If the two values are objects, the resulting object should have all the keys that exist
  on either object. If a key belongs to both objects, deepmerge the two associated values.
  Otherwise, add the key-value pair to the resulting object.
- If the two values are arrays, the resulting array should be the same length as the longer
  array. Apply the same logic as you would with objects, but treat the indices as keys.
- Otherwise the resulting value is obj2.

You can assume obj1 and obj2 are the output of JSON.parse().

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2755
bun fullcheck 2755
```
