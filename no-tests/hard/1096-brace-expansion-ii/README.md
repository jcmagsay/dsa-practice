# 1096. Brace Expansion II

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/brace-expansion-ii/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Under the grammar given below, strings can represent a set of lowercase words. Let R(expr)
denote the set of words the expression represents.

The grammar can best be understood through simple examples:

- Single letters represent a singleton set containing that word.
  - R("a") = {"a"}
  - R("w") = {"w"}
- When we take a comma-delimited list of two or more expressions, we take the union of
  possibilities.
  - R("{a,b,c}") = {"a","b","c"}
  - R("{{a,b},{b,c}}") = {"a","b","c"} (notice the final set only contains each word
    at most once)
- When we concatenate two expressions, we take the set of possible concatenations between two
  words where the first word comes from the first expression and the second word comes from
  the second expression.
  - R("{a,b}{c,d}") = {"ac","ad","bc","bd"}
  - R("a{b,c}{d,e}f{g,h}") = {"abdfg", "abdfh", "abefg", "abefh", "acdfg", "acdfh",
    "acefg", "acefh"}

Formally, the three rules for our grammar:

- For every lowercase letter x, we have R(x) = {x}.
- For expressions e1, e2, ... , ek with k >= 2, we have R({e1, e2, ...}) = R(e1) ∪ R(e2) ∪ ...
- For expressions e1 and e2, we have R(e1 + e2) = {a + b for (a, b) in R(e1) × R(e2)},
  where + denotes concatenation, and × denotes the cartesian product.

Given an expression representing a set of words under the given grammar, return the sorted list
of words that the expression represents.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1096
bun fullcheck 1096
```
