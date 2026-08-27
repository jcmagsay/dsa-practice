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

## Examples

### Obvious cases

**shared prefix**

- Input arguments: `[["flower","flow","flight"]]`
- Expected: `"fl"`

**Why this is correct:** Every string in `["flower","flow","flight"]` begins with `fl`. Extending by one more character fails for at least one string (or reaches the shortest string), so `fl` is the longest common prefix.

**no common prefix**

- Input arguments: `[["dog","racecar","car"]]`
- Expected: `""`

**Why this is correct:** Every string in `["dog","racecar","car"]` begins with ``. Extending by one more character fails for at least one string (or reaches the shortest string), so `` is the longest common prefix.

**shortest word is the prefix**

- Input arguments: `[["car","carbon","cart"]]`
- Expected: `"car"`

**Why this is correct:** Every string in `["car","carbon","cart"]` begins with `car`. Extending by one more character fails for at least one string (or reaches the shortest string), so `car` is the longest common prefix.

**all words are identical**

- Input arguments: `[["same","same","same"]]`
- Expected: `"same"`

**Why this is correct:** Every string in `["same","same","same"]` begins with `same`. Extending by one more character fails for at least one string (or reaches the shortest string), so `same` is the longest common prefix.

**one-character common prefix**

- Input arguments: `[["apple","anchor","axis"]]`
- Expected: `"a"`

**Why this is correct:** Every string in `["apple","anchor","axis"]` begins with `a`. Extending by one more character fails for at least one string (or reaches the shortest string), so `a` is the longest common prefix.

### Edge and outlier cases

**one string**

- Input arguments: `[["alone"]]`
- Expected: `"alone"`

**Why this is correct:** Every string in `["alone"]` begins with `alone`. Extending by one more character fails for at least one string (or reaches the shortest string), so `alone` is the longest common prefix.

**empty member**

- Input arguments: `[["abc",""]]`
- Expected: `""`

**Why this is correct:** Every string in `["abc",""]` begins with ``. Extending by one more character fails for at least one string (or reaches the shortest string), so `` is the longest common prefix.

**prefix is whole shortest**

- Input arguments: `[["interview","inter","internet"]]`
- Expected: `"inter"`

**Why this is correct:** Every string in `["interview","inter","internet"]` begins with `inter`. Extending by one more character fails for at least one string (or reaches the shortest string), so `inter` is the longest common prefix.

**one-character shortest member**

- Input arguments: `[["a","ab","ac"]]`
- Expected: `"a"`

**Why this is correct:** Every string in `["a","ab","ac"]` begins with `a`. Extending by one more character fails for at least one string (or reaches the shortest string), so `a` is the longest common prefix.

**mismatch follows several shared characters**

- Input arguments: `[["prefix","preform","prevent"]]`
- Expected: `"pre"`

**Why this is correct:** Every string in `["prefix","preform","prevent"]` begins with `pre`. Extending by one more character fails for at least one string (or reaches the shortest string), so `pre` is the longest common prefix.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 14
bun fullcheck 14
bun perfcheck 14
```
