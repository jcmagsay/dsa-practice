# 470. Implement Rand10() Using Rand7()

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/implement-rand10-using-rand7/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given the API rand7() that generates a uniform random integer in the range [1, 7],
write a function rand10() that generates a uniform random integer in the range [1, 10].
You can only call the API rand7(), and you shouldn't call any other API. Please do not
use a language's built-in random API.

Each test case will have one internal argument n, the number of times that your implemented
function rand10() will be called while testing. Note that this is not an argument passed to
rand10().

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 470
bun fullcheck 470
```
