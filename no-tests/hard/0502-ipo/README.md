# 502. IPO

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/ipo/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Suppose LeetCode will start its IPO soon. In order to sell a good price of
its shares to Venture Capital, LeetCode would like to work on some projects
to increase its capital before the IPO. Since it has limited resources, it
can only finish at most k distinct projects before the IPO. Help LeetCode
design the best way to maximize its total capital after finishing at most
k distinct projects.

You are given n projects where the ith project has a pure profit profits[i]
and a minimum capital of capital[i] is needed to start it.

Initially, you have w capital. When you finish a project, you will obtain
its pure profit and the profit will be added to your total capital.

Pick a list of at most k distinct projects from given projects to maximize
your final capital, and return the final maximized capital.

The answer is guaranteed to fit in a 32-bit signed integer.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 502
bun fullcheck 502
```
