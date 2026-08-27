/**
 * 2303. Calculate Amount Paid in Taxes
 * https://leetcode.com/problems/calculate-amount-paid-in-taxes/
 * Difficulty: Easy
 *
 * You are given a 0-indexed 2D integer array brackets where brackets[i] = [upperi, percenti]
 * means that the ith tax bracket has an upper bound of upperi and is taxed at a rate of percenti.
 * The brackets are sorted by upper bound (i.e. upperi-1 < upperi for 0 < i < brackets.length).
 *
 * Tax is calculated as follows:
 * - The first upper0 dollars earned are taxed at a rate of percent0.
 * - The next upper1 - upper0 dollars earned are taxed at a rate of percent1.
 * - The next upper2 - upper1 dollars earned are taxed at a rate of percent2.
 * - And so on.
 *
 * You are given an integer income representing the amount of money you earned. Return the
 * amount of money that you have to pay in taxes. Answers within 10-5 of the actual answer
 * will be accepted.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [brackets: unknown, income: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (brackets: unknown, income: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
