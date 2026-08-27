# 332. Reconstruct Itinerary

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/reconstruct-itinerary/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a list of airline tickets where tickets[i] = [fromi, toi] represent the departure
and the arrival airports of one flight. Reconstruct the itinerary in order and return it.

All of the tickets belong to a man who departs from "JFK", thus, the itinerary must begin with
"JFK". If there are multiple valid itineraries, you should return the itinerary that has the
smallest lexical order when read as a single string.

For example, the itinerary ["JFK", "LGA"] has a smaller lexical order than ["JFK", "LGB"].

You may assume all tickets form at least one valid itinerary. You must use all the tickets once
and only once.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 332
bun fullcheck 332
```
