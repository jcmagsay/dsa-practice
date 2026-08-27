# 1600. Throne Inheritance

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/throne-inheritance/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

A kingdom consists of a king, his children, his grandchildren, and so on. Every once in a while,
someone in the family dies or a child is born.

The kingdom has a well-defined order of inheritance that consists of the king as the first
member. Let's define the recursive function Successor(x, curOrder), which given a person x and
the inheritance order so far, returns who should be the next person after x in the order of
inheritance.

For example, assume we have a kingdom that consists of the king, his children Alice and Bob
(Alice is older than Bob), and finally Alice's son Jack.

1. In the beginning, curOrder will be ["king"].
2. Calling Successor(king, curOrder) will return Alice, so we append to curOrder to
   get ["king", "Alice"].
3. Calling Successor(Alice, curOrder) will return Jack, so we append to curOrder to
   get ["king", "Alice", "Jack"].
4. Calling Successor(Jack, curOrder) will return Bob, so we append to curOrder to
   get ["king", "Alice", "Jack", "Bob"].
5. Calling Successor(Bob, curOrder) will return null. Thus the order of inheritance
   will be ["king", "Alice", "Jack", "Bob"].

Using the above function, we can always obtain a unique order of inheritance.

Implement the ThroneInheritance class:

- ThroneInheritance(string kingName) Initializes an object of the ThroneInheritance class.
  The name of the king is given as part of the constructor.
- void birth(string parentName, string childName) Indicates that parentName gave birth
  to childName.
- void death(string name) Indicates the death of name. The death of the person doesn't
  affect the Successor function nor the current inheritance order. You can treat it as
  just marking the person as dead.
- string[] getInheritanceOrder() Returns a list representing the current order of inheritance
  excluding dead people.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 1600
bun fullcheck 1600
```
