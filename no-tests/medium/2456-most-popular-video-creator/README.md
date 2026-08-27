# 2456. Most Popular Video Creator

- Difficulty: **Medium**
- [Open on LeetCode](https://leetcode.com/problems/most-popular-video-creator/)
- [Open the TypeScript solution](./solution.ts)
- [Open the test cases](./tests.test.ts)

## Problem

You are given two string arrays creators and ids, and an integer array views, all of length n.
The ith video on a platform was created by creators[i], has an id of ids[i], and has views[i]
views.

The popularity of a creator is the sum of the number of views on all of the creator's videos.
Find the creator with the highest popularity and the id of their most viewed video.

- If multiple creators have the highest popularity, find all of them.
- If multiple videos have the highest view count for a creator, find the lexicographically
  smallest id.

Note: It is possible for different videos to have the same id, meaning that ids do not uniquely
identify a video. For example, two videos with the same ID are considered as distinct videos
with their own viewcount.

Return a 2D array of strings answer where answer[i] = [creatorsi, idi] means that creatorsi
has the highest popularity and idi is the id of their most popular video. The answer can be
returned in any order.

## Input constraints

- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds.

## Examples

No reviewed examples are available yet.

## Practice

Implement the single `solve` function in the adjacent TypeScript file. Run the obvious cases first, then the complete suite:

```bash
bun brutecheck 2456
bun fullcheck 2456
```
