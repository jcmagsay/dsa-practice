# 76. Minimum Window Substring

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/minimum-window-substring/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given two strings s and t of lengths m and n respectively, return the minimum window substring
of s such that every character in t (including duplicates) is included in the window. If there
is no such substring, return the empty string "".

The testcases will be generated such that the answer is unique.

## Input constraints

- `1 <= s.length, t.length <= 10^5`
- `s` and `t` contain English letters.

## Examples and test coverage

### Lite · core behavior

- **classic window**
  - Input: `["ADOBECODEBANC","ABC"]`
  - Expected: `"BANC"`
- **minimum window occurs at end**
  - Input: `["abdecfab","abc"]`
  - Expected: `"cfab"`
- **exact target permutation**
  - Input: `["xyyzyzyx","xyz"]`
  - Expected: `"zyx"`
- **three-character interior window**
  - Input: `["cabefgecdaecf","cae"]`
  - Expected: `"aec"`
- **two-character suffix**
  - Input: `["bba","ab"]`
  - Expected: `"ba"`

### Hard · edge and outlier behavior

- **exact match**
  - Input: `["a","a"]`
  - Expected: `"a"`
- **impossible**
  - Input: `["a","aa"]`
  - Expected: `""`
- **respects duplicate need**
  - Input: `["aaab","aab"]`
  - Expected: `"aab"`
- **case sensitive**
  - Input: `["aA","A"]`
  - Expected: `"A"`
- **all target characters identical**
  - Input: `["aaaaa","aaa"]`
  - Expected: `"aaa"`

### Performance · O(|s| + |t|)

- finds a suffix window at maximum source length (|s| = 100,000)

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:

```bash
bun lite 76
bun hard 76
bun perf 76
bun full 76
```
