/**
 * 2058. Find the Minimum and Maximum Number of Nodes Between Critical Points
 * https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/
 * Difficulty: Medium
 *
 * A critical point in a linked list is defined as either a local maxima or a local minima.
 *
 * A node is a local maxima if the current node has a value strictly greater than the previous node
 * and the next node.
 *
 * A node is a local minima if the current node has a value strictly smaller than the previous node
 * and the next node.
 *
 * Note that a node can only be a local maxima/minima if there exists both a previous node and a
 * next node.
 *
 * Given a linked list head, return an array of length 2 containing [minDistance, maxDistance]
 * where minDistance is the minimum distance between any two distinct critical points and
 * maxDistance is the maximum distance between any two distinct critical points. If there are
 * fewer than two critical points, return [-1, -1].
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
