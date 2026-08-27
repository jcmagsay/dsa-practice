# 1490. Clone N-ary Tree

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/clone-n-ary-tree/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Given a root of an N-ary tree, return a deep copy (clone) of the tree.

Each node in the n-ary tree contains a val (int) and a list (List[Node]) of its children.

class Node {
public int val;
public List<Node> children;
}

Nary-Tree input serialization is represented in their level order traversal, each group
of children is separated by the null value (See examples).

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1490
bun fullcheck 1490
```
