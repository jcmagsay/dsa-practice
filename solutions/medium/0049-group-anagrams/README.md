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

## Examples

### Obvious cases

**groups words**

- Input arguments: `[["eat","tea","tan","ate","nat","bat"]]`
- Expected: `[["bat"],["nat","tan"],["ate","eat","tea"]]`

**Why this is correct:** Sorting each word's characters gives canonical keys. The key groups are `{"aet":["eat","tea","ate"],"ant":["tan","nat"],"abt":["bat"]}`; words share a group exactly when their keys match, producing `[["bat"],["nat","tan"],["ate","eat","tea"]]` up to permitted group order.

**groups two pairs**

- Input arguments: `[["listen","silent","rat","tar"]]`
- Expected: `[["listen","silent"],["rat","tar"]]`

**Why this is correct:** Sorting each word's characters gives canonical keys. The key groups are `{"eilnst":["listen","silent"],"art":["rat","tar"]}`; words share a group exactly when their keys match, producing `[["listen","silent"],["rat","tar"]]` up to permitted group order.

**keeps unrelated words separate**

- Input arguments: `[["abc","de","f"]]`
- Expected: `[["abc"],["de"],["f"]]`

**Why this is correct:** Sorting each word's characters gives canonical keys. The key groups are `{"abc":["abc"],"de":["de"],"f":["f"]}`; words share a group exactly when their keys match, producing `[["abc"],["de"],["f"]]` up to permitted group order.

**groups by character multiplicity**

- Input arguments: `[["aab","aba","baa","abb"]]`
- Expected: `[["aab","aba","baa"],["abb"]]`

**Why this is correct:** Sorting each word's characters gives canonical keys. The key groups are `{"aab":["aab","aba","baa"],"abb":["abb"]}`; words share a group exactly when their keys match, producing `[["aab","aba","baa"],["abb"]]` up to permitted group order.

**groups several word lengths**

- Input arguments: `[["no","on","stone","tones","x"]]`
- Expected: `[["no","on"],["stone","tones"],["x"]]`

**Why this is correct:** Sorting each word's characters gives canonical keys. The key groups are `{"no":["no","on"],"enost":["stone","tones"],"x":["x"]}`; words share a group exactly when their keys match, producing `[["no","on"],["stone","tones"],["x"]]` up to permitted group order.

### Edge and outlier cases

**empty word**

- Input arguments: `[[""]]`
- Expected: `[[""]]`

**Why this is correct:** Sorting each word's characters gives canonical keys. The key groups are `{"":[""]}`; words share a group exactly when their keys match, producing `[[""]]` up to permitted group order.

**single word**

- Input arguments: `[["a"]]`
- Expected: `[["a"]]`

**Why this is correct:** Sorting each word's characters gives canonical keys. The key groups are `{"a":["a"]}`; words share a group exactly when their keys match, producing `[["a"]]` up to permitted group order.

**keeps duplicates**

- Input arguments: `[["ab","ba","ab"]]`
- Expected: `[["ab","ab","ba"]]`

**Why this is correct:** Sorting each word's characters gives canonical keys. The key groups are `{"ab":["ab","ba","ab"]}`; words share a group exactly when their keys match, producing `[["ab","ab","ba"]]` up to permitted group order.

**keeps duplicate empty words**

- Input arguments: `[["",""]]`
- Expected: `[["",""]]`

**Why this is correct:** Sorting each word's characters gives canonical keys. The key groups are `{"":["",""]}`; words share a group exactly when their keys match, producing `[["",""]]` up to permitted group order.

**does not group equal-length non-anagrams**

- Input arguments: `[["abc","def","ghi"]]`
- Expected: `[["abc"],["def"],["ghi"]]`

**Why this is correct:** Sorting each word's characters gives canonical keys. The key groups are `{"abc":["abc"],"def":["def"],"ghi":["ghi"]}`; words share a group exactly when their keys match, producing `[["abc"],["def"],["ghi"]]` up to permitted group order.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 49
bun fullcheck 49
bun perfcheck 49
```
