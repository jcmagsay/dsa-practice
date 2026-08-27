# 1410. HTML Entity Parser

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/html-entity-parser/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

HTML entity parser is the parser that takes HTML code as input and replace all the
entities of the special characters by the characters itself.

The special characters and their entities for HTML are:

- Quotation Mark: the entity is &quot; and symbol character is ".
- Single Quote Mark: the entity is &apos; and symbol character is '.
- Ampersand: the entity is &amp; and symbol character is &.
- Greater Than Sign: the entity is &gt; and symbol character is >.
- Less Than Sign: the entity is &lt; and symbol character is <.
- Slash: the entity is &frasl; and symbol character is /.

Given the input text string to the HTML parser, you have to implement the entity parser.

Return the text after replacing the entities by the special characters.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1410
bun fullcheck 1410
```
