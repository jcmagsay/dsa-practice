# 734. Sentence Similarity

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/sentence-similarity/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

We can represent a sentence as an array of words, for example, the sentence
"I am happy with leetcode" can be represented as arr = ["I","am",happy","with","leetcode"].

Given two sentences sentence1 and sentence2 each represented as a string array and given an
array of string pairs similarPairs where similarPairs[i] = [xi, yi] indicates that the two
words xi and yi are similar.

Return true if sentence1 and sentence2 are similar, or false if they are not similar.

Two sentences are similar if:

- They have the same length (i.e., the same number of words)
- sentence1[i] and sentence2[i] are similar.

Notice that a word is always similar to itself, also notice that the similarity relation is
not transitive. For example, if the words a and b are similar, and the words b and c are
similar, a and c are not necessarily similar.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 734
bun fullcheck 734
```
