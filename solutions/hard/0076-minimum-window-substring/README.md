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

## Examples

### Obvious cases

**classic window**

- Input arguments: `["ADOBECODEBANC","ABC"]`
- Expected: `"BANC"`

**Why this is correct:** The window `BANC` contains every character of `ABC` with at least the required multiplicity. Checking every shorter substring of `ADOBECODEBANC` finds none satisfying those counts, so this is a minimum window.

**minimum window occurs at end**

- Input arguments: `["abdecfab","abc"]`
- Expected: `"cfab"`

**Why this is correct:** The window `cfab` contains every character of `abc` with at least the required multiplicity. Checking every shorter substring of `abdecfab` finds none satisfying those counts, so this is a minimum window.

**exact target permutation**

- Input arguments: `["xyyzyzyx","xyz"]`
- Expected: `"zyx"`

**Why this is correct:** The window `zyx` contains every character of `xyz` with at least the required multiplicity. Checking every shorter substring of `xyyzyzyx` finds none satisfying those counts, so this is a minimum window.

**three-character interior window**

- Input arguments: `["cabefgecdaecf","cae"]`
- Expected: `"aec"`

**Why this is correct:** The window `aec` contains every character of `cae` with at least the required multiplicity. Checking every shorter substring of `cabefgecdaecf` finds none satisfying those counts, so this is a minimum window.

**two-character suffix**

- Input arguments: `["bba","ab"]`
- Expected: `"ba"`

**Why this is correct:** The window `ba` contains every character of `ab` with at least the required multiplicity. Checking every shorter substring of `bba` finds none satisfying those counts, so this is a minimum window.

### Edge and outlier cases

**exact match**

- Input arguments: `["a","a"]`
- Expected: `"a"`

**Why this is correct:** The window `a` contains every character of `a` with at least the required multiplicity. Checking every shorter substring of `a` finds none satisfying those counts, so this is a minimum window.

**impossible**

- Input arguments: `["a","aa"]`
- Expected: `""`

**Why this is correct:** No substring of `a` contains every character of `aa` with its required multiplicity, so the required no-window result is the empty string.

**respects duplicate need**

- Input arguments: `["aaab","aab"]`
- Expected: `"aab"`

**Why this is correct:** The window `aab` contains every character of `aab` with at least the required multiplicity. Checking every shorter substring of `aaab` finds none satisfying those counts, so this is a minimum window.

**case sensitive**

- Input arguments: `["aA","A"]`
- Expected: `"A"`

**Why this is correct:** The window `A` contains every character of `A` with at least the required multiplicity. Checking every shorter substring of `aA` finds none satisfying those counts, so this is a minimum window.

**all target characters identical**

- Input arguments: `["aaaaa","aaa"]`
- Expected: `"aaa"`

**Why this is correct:** The window `aaa` contains every character of `aaa` with at least the required multiplicity. Checking every shorter substring of `aaaaa` finds none satisfying those counts, so this is a minimum window.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 76
bun fullcheck 76
bun perfcheck 76
```
