# 800. Similar RGB Color

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/similar-rgb-color/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

The red-green-blue color "#AABBCC" can be written as "#ABC" in shorthand.

- For example, "#15c" is shorthand for the color "#1155cc".

The similarity between the two colors "#ABCDEF" and "#UVWXYZ"
is -(AB - UV)2 - (CD - WX)2 - (EF - YZ)2.

Given a string color that follows the format "#ABCDEF", return a string represents
the color that is most similar to the given color and has a shorthand (i.e., it can
be represented as some "#XYZ").

Any answer which has the same highest similarity as the best answer will be accepted.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 800
bun fullcheck 800
```
