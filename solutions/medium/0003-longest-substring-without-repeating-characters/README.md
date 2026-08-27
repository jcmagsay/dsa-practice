# 3. Longest Substring Without Repeating Characters

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/longest-substring-without-repeating-characters/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a string `s`, find the length of the longest substring without repeating characters.

## Input constraints

- `0 <= s.length <= 5 * 10^4`
- `s` may contain letters, digits, symbols, and spaces.

## Examples

### Obvious cases

**repeating sequence**

- Input arguments: `["abcabcbb"]`
- Expected: `3`

**Why this is correct:** A longest witness is `abc`: it has `3` characters and `new Set(witness).size = 3`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than `3`.

**all same**

- Input arguments: `["bbbbb"]`
- Expected: `1`

**Why this is correct:** A longest witness is `b`: it has `1` characters and `new Set(witness).size = 1`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than `1`.

**repeat after a new run begins**

- Input arguments: `["pwwkew"]`
- Expected: `3`

**Why this is correct:** A longest witness is `wke`: it has `3` characters and `new Set(witness).size = 3`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than `3`.

**overlapping repeat**

- Input arguments: `["dvdf"]`
- Expected: `3`

**Why this is correct:** A longest witness is `vdf`: it has `3` characters and `new Set(witness).size = 3`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than `3`.

**long unique suffix**

- Input arguments: `["anviaj"]`
- Expected: `5`

**Why this is correct:** A longest witness is `nviaj`: it has `5` characters and `new Set(witness).size = 5`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than `5`.

### Edge and outlier cases

**empty**

- Input arguments: `[""]`
- Expected: `0`

**Why this is correct:** A longest witness is ``: it has `0` characters and `new Set(witness).size = 0`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than `0`.

**repeat moves left boundary**

- Input arguments: `["abba"]`
- Expected: `2`

**Why this is correct:** A longest witness is `ab`: it has `2` characters and `new Set(witness).size = 2`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than `2`.

**spaces are characters**

- Input arguments: `["a b c a"]`
- Expected: `3`

**Why this is correct:** A longest witness is `a b`: it has `3` characters and `new Set(witness).size = 3`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than `3`.

**single character**

- Input arguments: `["x"]`
- Expected: `1`

**Why this is correct:** A longest witness is `x`: it has `1` characters and `new Set(witness).size = 1`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than `1`.

**delayed left-boundary movement**

- Input arguments: `["tmmzuxt"]`
- Expected: `5`

**Why this is correct:** A longest witness is `mzuxt`: it has `5` characters and `new Set(witness).size = 5`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than `5`.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 3
bun fullcheck 3
bun perfcheck 3
```
