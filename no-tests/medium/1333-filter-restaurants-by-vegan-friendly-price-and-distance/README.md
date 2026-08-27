# 1333. Filter Restaurants by Vegan-Friendly, Price and Distance

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the array restaurants where restaurants[i] = [idi, ratingi, veganFriendlyi, pricei, distancei].
You have to filter the restaurants using three filters.

The veganFriendly filter will be either true (meaning you should only include restaurants with
veganFriendlyi set to true) or false (meaning you can include any restaurant). In addition, you
have the filters maxPrice and maxDistance which are the maximum value for price and distance of
restaurants you should consider respectively.

Return the array of restaurant IDs after filtering, ordered by rating from highest to lowest.
For restaurants with the same rating, order them by id from highest to lowest. For simplicity
veganFriendlyi and veganFriendly take value 1 when it is true, and 0 when it is false.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1333
bun fullcheck 1333
```
