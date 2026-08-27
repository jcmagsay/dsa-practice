# 1178. Number of Valid Words for Each Puzzle

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

With respect to a given puzzle string, a word is valid if both the following conditions
are satisfied:

- word contains the first letter of puzzle.
- For each letter in word, that letter is in puzzle.
  - For example, if the puzzle is "abcdefg", then valid words are "faced", "cabbage",
    and "baggage", while
  - invalid words are "beefed" (does not include 'a') and "based" (includes 's' which
    is not in the puzzle).

Return an array answer, where answer[i] is the number of words in the given word list words
that is valid with respect to the puzzle puzzles[i].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1178
bun fullcheck 1178
```
