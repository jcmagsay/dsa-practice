/**
 * 3313. Find the Last Marked Nodes in Tree
 * https://leetcode.com/problems/find-the-last-marked-nodes-in-tree/
 * Difficulty: Hard
 *
 * There exists an undirected tree with n nodes numbered 0 to n - 1. You are given a 2D
 * integer array edges of length n - 1, where edges[i] = [ui, vi] indicates that there
 * is an edge between nodes ui and vi in the tree.
 *
 * Initially, all nodes are unmarked. After every second, you mark all unmarked nodes which
 * have at least one marked node adjacent to them.
 *
 * Return an array nodes where nodes[i] is the last node to get marked in the tree, if you
 * mark node i at time t = 0. If nodes[i] has multiple answers for any node i, you can
 * choose any one answer.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [edges: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (edges: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
