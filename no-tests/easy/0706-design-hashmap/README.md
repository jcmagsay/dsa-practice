# 706. Design HashMap

- Difficulty: **Easy**
- [Open on LeetCode](https://leetcode.com/problems/design-hashmap/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

Design a HashMap without using any built-in hash table libraries.
Implement the MyHashMap class:

- MyHashMap() initializes the object with an empty map.
- void put(int key, int value) inserts a (key, value) pair into the HashMap.
  If the key already exists in the map, update the corresponding value.
- int get(int key) returns the value to which the specified key is mapped,
  or -1 if this map contains no mapping for the key.
- void remove(key) removes the key and its corresponding value if the map
  contains the mapping for the key.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 706
bun fullcheck 706
```
