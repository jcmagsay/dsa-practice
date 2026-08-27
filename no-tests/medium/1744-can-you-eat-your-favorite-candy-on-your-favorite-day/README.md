# 1744. Can You Eat Your Favorite Candy on Your Favorite Day?

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given a (0-indexed) array of positive integers candiesCount where candiesCount[i]
represents the number of candies of the ith type you have. You are also given a 2D array
queries where queries[i] = [favoriteTypei, favoriteDayi, dailyCapi].

You play a game with the following rules:

- You start eating candies on day 0.
- You cannot eat any candy of type i unless you have eaten all candies of type i - 1.
- You must eat at least one candy per day until you have eaten all the candies.

Construct a boolean array answer such that answer.length == queries.length and answer[i] is
true if you can eat a candy of type favoriteTypei on day favoriteDayi without eating more
than dailyCapi candies on any day, and false otherwise. Note that you can eat different
types of candy on the same day, provided that you follow rule 2.

Return the constructed array answer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1744
bun fullcheck 1744
```
