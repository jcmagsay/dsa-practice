# 1629. Slowest Key

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/slowest-key/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A newly designed keypad was tested, where a tester pressed a sequence of n keys, one at a time.

You are given a string keysPressed of length n, where keysPressed[i] was the ith key pressed in
the testing sequence, and a sorted list releaseTimes, where releaseTimes[i] was the time the
ith key was released. Both arrays are 0-indexed. The 0th key was pressed at the time 0, and
every subsequent key was pressed at the exact time the previous key was released.

The tester wants to know the key of the keypress that had the longest duration. The ith keypress
had a duration of releaseTimes[i] - releaseTimes[i - 1], and the 0th keypress had a duration of
releaseTimes[0].

Note that the same key could have been pressed multiple times during the test, and these multiple
presses of the same key may not have had the same duration.

Return the key of the keypress that had the longest duration. If there are multiple such
keypresses, return the lexicographically largest key of the keypresses.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1629
bun fullcheck 1629
```
