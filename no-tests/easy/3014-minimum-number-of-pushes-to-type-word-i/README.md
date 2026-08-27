# 3014. Minimum Number of Pushes to Type Word I

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a string word containing distinct lowercase English letters.

Telephone keypads have keys mapped with distinct collections of lowercase English letters,
which can be used to form words by pushing them. For example, the key 2 is mapped with
["a","b","c"], we need to push the key one time to type "a", two times to type "b", and
three times to type "c".

It is allowed to remap the keys numbered 2 to 9 to distinct collections of letters. The
keys can be remapped to any amount of letters, but each letter must be mapped to exactly
one key. You need to find the minimum number of times the keys will be pushed to type
the string word.

Return the minimum number of pushes needed to type word after remapping the keys.

An example mapping of letters to keys on a telephone keypad is given below. Note that
1, *, #, and 0 do not map to any letters.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3014
bun fullcheck 3014
```
