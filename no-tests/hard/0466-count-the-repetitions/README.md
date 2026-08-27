# 466. Count The Repetitions

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/count-the-repetitions/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We define str = [s, n] as the string str which consists of the string s concatenated n times.

- For example, str == ["abc", 3] =="abcabcabc".

We define that string s1 can be obtained from string s2 if we can remove some characters from
s2 such that it becomes s1.

- For example, s1 = "abc" can be obtained from s2 = "abdbec" based on our definition by
  removing the bolded underlined characters.

You are given two strings s1 and s2 and two integers n1 and n2. You have the two strings
str1 = [s1, n1] and str2 = [s2, n2].

Return the maximum integer m such that str = [str2, m] can be obtained from str1.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 466
bun fullcheck 466
```
