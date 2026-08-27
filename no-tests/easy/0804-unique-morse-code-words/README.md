# 804. Unique Morse Code Words

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/unique-morse-code-words/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

International Morse Code defines a standard encoding where
each letter is mapped to a series of dots and dashes, as
follows: "a" maps to ".-", "b" maps to "-...",
"c" maps to "-.-.", and so on.

For convenience, the full table for the 26 letters of the
English alphabet is given below:

[".-","-...","-.-.","-..",".","..-.","--.","....","..",
".---","-.-",".-..","--","-.","---",".--.","--.-",".-.",
"...","-","..-","...-",".--","-..-","-.--","--.."]

Now, given a list of words, each word can be written as a
concatenation of the Morse code of each letter.
For example, "cba" can be written as "-.-..--...",
(which is the concatenation "-.-." + "-..." + ".-").
We'll call such a concatenation, the transformation of a word.

Return the number of different transformations
among all words we have.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 804
bun fullcheck 804
```
