/**
 * 1168. Optimize Water Distribution in a Village
 * https://leetcode.com/problems/optimize-water-distribution-in-a-village/
 * Difficulty: Hard
 *
 * There are n houses in a village. We want to supply water for all the houses by building
 * wells and laying pipes.
 *
 * For each house i, we can either build a well inside it directly with cost wells[i - 1]
 * (note the -1 due to 0-indexing), or pipe in water from another well to it. The costs
 * to lay pipes between houses are given by the array pipes where each
 * pipes[j] = [house1j, house2j, costj] represents the cost to connect house1j and house2j
 * together using a pipe. Connections are bidirectional, and there could be multiple valid
 * connections between the same two houses with different costs.
 *
 * Return the minimum total cost to supply water to all houses.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [n: unknown, wells: unknown, pipes: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (n: unknown, wells: unknown, pipes: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
