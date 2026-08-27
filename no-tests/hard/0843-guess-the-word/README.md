# 843. Guess the Word

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/guess-the-word/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given an array of unique strings words where words[i] is six letters long. One word of
words was chosen as a secret word.

You are also given the helper object Master. You may call Master.guess(word) where word is a
six-letter-long string, and it must be from words. Master.guess(word) returns:

- -1 if word is not from words, or
- an integer representing the number of exact matches (value and position) of your guess to
  the secret word.

There is a parameter allowedGuesses for each test case where allowedGuesses is the maximum
number of times you can call Master.guess(word).

For each test case, you should call Master.guess with the secret word without exceeding the
maximum number of allowed guesses. You will get:

- "Either you took too many guesses, or you did not find the secret word." if you called
  Master.guess more than allowedGuesses times or if you did not call Master.guess with the
  secret word, or
- "You guessed the secret word correctly." if you called Master.guess with the secret word
  with the number of calls to Master.guess less than or equal to allowedGuesses.

The test cases are generated such that you can guess the secret word with a reasonable
strategy (other than using the bruteforce method).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 843
bun fullcheck 843
```
