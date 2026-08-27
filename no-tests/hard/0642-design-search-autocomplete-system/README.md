# 642. Design Search Autocomplete System

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/design-search-autocomplete-system/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a search autocomplete system for a search engine. Users may input a sentence (at
least one word and end with a special character '#').

You are given a string array sentences and an integer array times both of length n where
sentences[i] is a previously typed sentence and times[i] is the corresponding number of
times the sentence was typed. For each input character except '#', return the top 3
historical hot sentences that have the same prefix as the part of the sentence already typed.

Here are the specific rules:

- The hot degree for a sentence is defined as the number of times a user typed the exactly
  same sentence before.
- The returned top 3 hot sentences should be sorted by hot degree (The first is the hottest
  one). If several sentences have the same hot degree, use ASCII-code order (smaller one
  appears first).
- If less than 3 hot sentences exist, return as many as you can.
- When the input is a special character, it means the sentence ends, and in this case, you
  need to return an empty list.

Implement the AutocompleteSystem class:

- AutocompleteSystem(String[] sentences, int[] times) Initializes the object with the
  sentences and times arrays.
- List<String> input(char c) This indicates that the user typed the character c.
  - Returns an empty array [] if c == '#' and stores the inputted sentence in the system.
  - Returns the top 3 historical hot sentences that have the same prefix as the part of the
    sentence already typed. If there are fewer than 3 matches, return them all.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 642
bun fullcheck 642
```
