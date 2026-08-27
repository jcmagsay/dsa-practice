# 635. Design Log Storage System

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/design-log-storage-system/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given several logs, where each log contains a unique ID and timestamp. Timestamp is a
string that has the following format: Year:Month:Day:Hour:Minute:Second, for example,
2017:01:01:23:59:59. All domains are zero-padded decimal numbers.

Implement the LogSystem class:

- LogSystem() Initializes the LogSystem object.
- void put(int id, string timestamp) Stores the given log (id, timestamp) in your storage system.
- int[] retrieve(string start, string end, string granularity) Returns the IDs of the logs whose
  timestamps are within the range from start to end inclusive. start and end all have the same
  format as timestamp, and granularity means how precise the range should be (i.e. to the exact
  Day, Minute, etc.). For example, start = "2017:01:01:23:59:59", end = "2017:01:02:23:59:59",
  and granularity = "Day" means that we need to find the logs within the inclusive range from
  Jan. 1st 2017 to Jan. 2nd 2017, and the Hour, Minute, and Second for each log entry can be
  ignored.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 635
bun fullcheck 635
```
