/**
 * 1489. Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree
 * https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/
 * Difficulty: Hard
 *
 * Given a weighted undirected connected graph with n vertices numbered from 0 to n - 1, and an
 * array edges where edges[i] = [ai, bi, weighti] represents a bidirectional and weighted edge
 * between nodes ai and bi. A minimum spanning tree (MST) is a subset of the graph's edges that
 * connects all vertices without cycles and with the minimum possible total edge weight.
 *
 * Find all the critical and pseudo-critical edges in the given graph's minimum spanning tree
 * (MST). An MST edge whose deletion from the graph would cause the MST weight to increase is
 * called a critical edge. On the other hand, a pseudo-critical edge is that which can appear
 * in some MSTs but not all.
 *
 * Note that you can return the indices of the edges in any order.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [n: unknown, edges: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (n: unknown, edges: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
