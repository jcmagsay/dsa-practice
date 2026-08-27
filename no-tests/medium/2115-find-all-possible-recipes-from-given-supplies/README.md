# 2115. Find All Possible Recipes from Given Supplies

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have information about n different recipes. You are given a string array recipes and a 2D
string array ingredients. The ith recipe has the name recipes[i], and you can create it if you
have all the needed ingredients from ingredients[i]. A recipe can also be an ingredient for
other recipes, i.e., ingredients[i] may contain a string that is in recipes.

You are also given a string array supplies containing all the ingredients that you initially
have, and you have an infinite supply of all of them.

Return a list of all the recipes that you can create. You may return the answer in any order.

Note that two recipes may contain each other in their ingredients.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2115
bun fullcheck 2115
```
