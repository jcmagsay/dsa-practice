# 966. Vowel Spellchecker

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/vowel-spellchecker/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a wordlist, we want to implement a spellchecker that converts a query word into a correct word.
For a given query word, the spell checker handles two categories of spelling mistakes:

- Capitalization: If the query matches a word in the wordlist (case-insensitive), then the query word
  is returned with the same case as the case in the wordlist.
  Example: wordlist = ["yellow"], query = "YellOw": correct = "yellow"
  Example: wordlist = ["Yellow"], query = "yellow": correct = "Yellow"
  Example: wordlist = ["yellow"], query = "yellow": correct = "yellow"
- Vowel Errors: If after replacing the vowels ('a', 'e', 'i', 'o', 'u') of the query word with any vowel
  individually, it matches a word in the wordlist (case-insensitive), then the query word is returned
  with the same case as the match in the wordlist.
  Example: wordlist = ["YellOw"], query = "yollow": correct = "YellOw"
  Example: wordlist = ["YellOw"], query = "yeellow": correct = "" (no match)
  Example: wordlist = ["YellOw"], query = "yllw": correct = "" (no match)

In addition, the spell checker operates under the following precedence rules:

- When the query exactly matches a word in the wordlist (case-sensitive), you should return the same word back.
- When the query matches a word up to capitlization, you should return the first such match in the wordlist.
- When the query matches a word up to vowel errors, you should return the first such match in the wordlist.
- If the query has no matches in the wordlist, you should return the empty string.

Given some queries, return a list of words answer, where answer[i] is the correct word for query = queries[i].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 966
bun fullcheck 966
```
