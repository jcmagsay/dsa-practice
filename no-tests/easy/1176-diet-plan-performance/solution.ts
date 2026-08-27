/**
 * 1176. Diet Plan Performance
 * https://leetcode.com/problems/diet-plan-performance/
 * Difficulty: Easy
 *
 * A dieter consumes calories[i] calories on the i-th day.
 *
 * Given an integer k, for every consecutive sequence of k days
 * (calories[i], calories[i+1], ..., calories[i+k-1] for all 0 <= i <= n-k),
 * they look at T, the total calories consumed during that sequence of k days
 * (calories[i] + calories[i+1] + ... + calories[i+k-1]):
 * - If T < lower, they performed poorly on their diet and lose 1 point;
 * - If T > upper, they performed well on their diet and gain 1 point;
 * - Otherwise, they performed normally and there is no change in points.
 *
 * Initially, the dieter has zero points. Return the total number of points the dieter
 * has after dieting for calories.length days.
 *
 * Note that the total points can be negative.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [
  calories: unknown,
  k: unknown,
  lower: unknown,
  upper: unknown,
];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  calories: unknown,
  k: unknown,
  lower: unknown,
  upper: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
