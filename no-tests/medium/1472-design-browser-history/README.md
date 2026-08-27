# 1472. Design Browser History

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-browser-history/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You have a browser of one tab where you start on the homepage and you
can visit another url, get back in the history number of steps or move
forward in the history number of steps.

Implement the BrowserHistory class:

- `BrowserHistory(string homepage)` Initializes the object with the
  homepage of the browser.
- `void visit(string url)` Visits url from the current page. It clears
  up all the forward history.
- `string back(int steps)` Move steps back in history. If you can only
  return x steps in the history and steps > x, you will return only x
  steps. Return the current url after moving back in history at most steps.
- `string forward(int steps)` Move steps forward in history. If you can
  only forward x steps in the history and steps > x, you will forward only
  x steps. Return the current url after forwarding in history at most steps.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1472
bun fullcheck 1472
```
