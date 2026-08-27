# 1634. Add Two Polynomials Represented as Linked Lists

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/add-two-polynomials-represented-as-linked-lists/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A polynomial linked list is a special type of linked list where every node represents a
term in a polynomial expression.

Each node has three attributes:

- coefficient: an integer representing the number multiplier of the term. The coefficient
  of the term 9x4 is 9.
- power: an integer representing the exponent. The power of the term 9x4 is 4.
- next: a pointer to the next node in the list, or null if it is the last node of the list.

For example, the polynomial 5x3 + 4x - 7 is represented by the polynomial linked list
illustrated below:

The polynomial linked list must be in its standard form: the polynomial must be in strictly
descending order by its power value. Also, terms with a coefficient of 0 are omitted.

Given two polynomial linked list heads, poly1 and poly2, add the polynomials together
and return the head of the sum of the polynomials.

PolyNode format:
The input/output format is as a list of n nodes, where each node is represented as
its [coefficient, power]. For example, the polynomial 5x3 + 4x - 7 would be represented
as: [[5,3],[4,1],[-7,0]].

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1634
bun fullcheck 1634
```
