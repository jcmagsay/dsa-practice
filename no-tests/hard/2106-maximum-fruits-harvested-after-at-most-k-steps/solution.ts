/**
 * 2106. Maximum Fruits Harvested After at Most K Steps
 * https://leetcode.com/problems/maximum-fruits-harvested-after-at-most-k-steps/
 * Difficulty: Hard
 *
 * Fruits are available at some positions on an infinite x-axis. You are given a 2D integer array
 * fruits where fruits[i] = [positioni, amounti] depicts amounti fruits at the position positioni.
 * fruits is already sorted by positioni in ascending order, and each positioni is unique.
 *
 * You are also given an integer startPos and an integer k. Initially, you are at the position
 * startPos. From any position, you can either walk to the left or right. It takes one step to
 * move one unit on the x-axis, and you can walk at most k steps in total. For every position
 * you reach, you harvest all the fruits at that position, and the fruits will disappear from
 * that position.
 *
 * Return the maximum total number of fruits you can harvest.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [fruits: unknown, startPos: unknown, k: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  fruits: unknown,
  startPos: unknown,
  k: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
