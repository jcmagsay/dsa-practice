# 433. Minimum Genetic Mutation

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/minimum-genetic-mutation/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A gene string can be represented by an 8-character long string, with choices from
'A', 'C', 'G', and 'T'.

Suppose we need to investigate a mutation from a gene string startGene to a gene
string endGene where one mutation is defined as one single character changed in the
gene string.

For example, "AACCGGTT" --> "AACCGGTA" is one mutation.

There is also a gene bank bank that records all the valid gene mutations. A gene must
be in bank to make it a valid gene string.

Given the two gene strings startGene and endGene and the gene bank bank, return the
minimum number of mutations needed to mutate from startGene to endGene. If there is
no such a mutation, return -1.

Note that the starting point is assumed to be valid, so it might not be included in
the bank.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 433
bun fullcheck 433
```
