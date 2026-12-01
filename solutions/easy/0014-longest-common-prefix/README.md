# 14. Longest Common Prefix

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/longest-common-prefix/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Write a function to find the longest common prefix string amongst an array of strings.

If there is no common prefix, return an empty string `""`.

## Input constraints

- `1 <= strs.length <= 200`
- `0 <= strs[i].length <= 200`
- Strings contain lowercase English letters.

## Examples and test coverage

### Lite · core behavior

- **shared prefix**
  - Input: `[["flower","flow","flight"]]`
  - Expected: `"fl"`
- **no common prefix**
  - Input: `[["dog","racecar","car"]]`
  - Expected: `""`
- **shortest word is the prefix**
  - Input: `[["car","carbon","cart"]]`
  - Expected: `"car"`
- **all words are identical**
  - Input: `[["same","same","same"]]`
  - Expected: `"same"`
- **one-character common prefix**
  - Input: `[["apple","anchor","axis"]]`
  - Expected: `"a"`

### Hard · edge and outlier behavior

- **one string**
  - Input: `[["alone"]]`
  - Expected: `"alone"`
- **empty member**
  - Input: `[["abc",""]]`
  - Expected: `""`
- **prefix is whole shortest**
  - Input: `[["interview","inter","internet"]]`
  - Expected: `"inter"`
- **one-character shortest member**
  - Input: `[["a","ab","ac"]]`
  - Expected: `"a"`
- **mismatch follows several shared characters**
  - Input: `[["prefix","preform","prevent"]]`
  - Expected: `"pre"`

### Performance · O(total characters)

- compares maximum-size shared prefixes (200 × 200 characters)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 14
bun hard 14
bun perf 14
bun full 14
```
