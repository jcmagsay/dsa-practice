# 49. Group Anagrams

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/group-anagrams/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given an array of strings `strs`, group the anagrams together. You can return the
answer in any order.

An Anagram is a word or phrase formed by rearranging the letters of a different
word or phrase, typically using all the original letters exactly once.

## Input constraints

- `1 <= strs.length <= 10^4`
- `0 <= strs[i].length <= 100`
- The total character count is at most `10^5`.

## Examples and test coverage

### Lite · core behavior

- **groups words**
  - Input: `[["eat","tea","tan","ate","nat","bat"]]`
  - Expected: `[["bat"],["nat","tan"],["ate","eat","tea"]]`
- **groups two pairs**
  - Input: `[["listen","silent","rat","tar"]]`
  - Expected: `[["listen","silent"],["rat","tar"]]`
- **keeps unrelated words separate**
  - Input: `[["abc","de","f"]]`
  - Expected: `[["abc"],["de"],["f"]]`
- **groups by character multiplicity**
  - Input: `[["aab","aba","baa","abb"]]`
  - Expected: `[["aab","aba","baa"],["abb"]]`
- **groups several word lengths**
  - Input: `[["no","on","stone","tones","x"]]`
  - Expected: `[["no","on"],["stone","tones"],["x"]]`

### Hard · edge and outlier behavior

- **empty word**
  - Input: `[[""]]`
  - Expected: `[[""]]`
- **single word**
  - Input: `[["a"]]`
  - Expected: `[["a"]]`
- **keeps duplicates**
  - Input: `[["ab","ba","ab"]]`
  - Expected: `[["ab","ab","ba"]]`
- **keeps duplicate empty words**
  - Input: `[["",""]]`
  - Expected: `[["",""]]`
- **does not group equal-length non-anagrams**
  - Input: `[["abc","def","ghi"]]`
  - Expected: `[["abc"],["def"],["ghi"]]`

### Performance · O(C log L) or better

- groups the maximum total character volume (C = 100,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 49
bun hard 49
bun perf 49
bun full 49
```
