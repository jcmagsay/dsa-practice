# 514. Freedom Trail

- Difficulty: **Hard**
- [Open on LeetCode](https://leetcode.com/problems/freedom-trail/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

In the video game Fallout 4, the quest "Road to Freedom" requires players to reach a metal dial
called the "Freedom Trail Ring" and use the dial to spell a specific keyword to open the door.

Given a string ring that represents the code engraved on the outer ring and another string key
that represents the keyword that needs to be spelled, return the minimum number of steps to spell
all the characters in the keyword.

Initially, the first character of the ring is aligned at the "12:00" direction. You should spell
all the characters in key one by one by rotating ring clockwise or anticlockwise to make each
character of the string key aligned at the "12:00" direction and then by pressing the center
button.

At the stage of rotating the ring to spell the key character key[i]:

- You can rotate the ring clockwise or anticlockwise by one place, which counts as one step.
  The final purpose of the rotation is to align one of ring's characters at the "12:00"
  direction, where this character must equal key[i].
- If the character key[i] has been aligned at the "12:00" direction, press the center button
  to spell, which also counts as one step. After the pressing, you could begin to spell the
  next character in the key (next stage). Otherwise, you have finished all the spelling.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 514
bun fullcheck 514
```
