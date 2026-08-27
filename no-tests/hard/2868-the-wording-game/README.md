# 2868. The Wording Game

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/the-wording-game/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Alice and Bob each have a lexicographically sorted array of strings named a and b respectively.

They are playing a wording game with the following rules:

- On each turn, the current player should play a word from their list such that the new word is
  closely greater than the last played word; then it's the other player's turn.
- If a player can't play a word on their turn, they lose.

Alice starts the game by playing her lexicographically smallest word.

Given a and b, return true if Alice can win knowing that both players play their best, and
false otherwise.

A word w is closely greater than a word z if the following conditions are met:

- w is lexicographically greater than z.
- If w1 is the first letter of w and z1 is the first letter of z, w1 should either be equal
  to z1 or be the letter after z1 in the alphabet.
- For example, the word "care" is closely greater than "book" and "car", but is not closely
  greater than "ant" or "cook".

A string s is lexicographically greater than a string t if in the first position where s and
t differ, string s has a letter that appears later in the alphabet than the corresponding
letter in t. If the first min(s.length, t.length) characters do not differ, then the longer
string is the lexicographically greater one.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2868
bun fullcheck 2868
```
