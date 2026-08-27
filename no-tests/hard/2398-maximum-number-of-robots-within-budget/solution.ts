/**
 * 2398. Maximum Number of Robots Within Budget
 * https://leetcode.com/problems/maximum-number-of-robots-within-budget/
 * Difficulty: Hard
 *
 * You have n robots. You are given two 0-indexed integer arrays, chargeTimes and runningCosts,
 * both of length n. The ith robot costs chargeTimes[i] units to charge and costs runningCosts[i]
 * units to run. You are also given an integer budget.
 *
 * The total cost of running k chosen robots is equal to max(chargeTimes) + k * sum(runningCosts),
 * where max(chargeTimes) is the largest charge cost among the k robots and sum(runningCosts) is
 * the sum of running costs among the k robots.
 *
 * Return the maximum number of consecutive robots you can run such that the total cost does not
 * exceed budget.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [
  chargeTimes: unknown,
  runningCosts: unknown,
  budget: unknown,
];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  chargeTimes: unknown,
  runningCosts: unknown,
  budget: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
