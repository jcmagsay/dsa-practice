/**
 * 1058. Minimize Rounding Error to Meet Target
 * https://leetcode.com/problems/minimize-rounding-error-to-meet-target/
 * Difficulty: Medium
 *
 * Given an array of prices [p1,p2...,pn] and a target, round each price pi to Roundi(pi) so
 * that the rounded array [Round1(p1),Round2(p2)...,Roundn(pn)] sums to the given target.
 * Each operation Roundi(pi) could be either Floor(pi) or Ceil(pi).
 *
 * Return the string "-1" if the rounded array is impossible to sum to target. Otherwise,
 * return the smallest rounding error, which is defined as Σ |Roundi(pi) - (pi)| for i from
 * 1 to n, as a string with three places after the decimal.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [prices: unknown, target: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (prices: unknown, target: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
