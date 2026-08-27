/**
 * 2819. Minimum Relative Loss After Buying Chocolates
 * https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/
 * Difficulty: Hard
 *
 * You are given an integer array prices, which shows the chocolate prices and a 2D integer
 * array queries, where queries[i] = [ki, mi].
 *
 * Alice and Bob went to buy some chocolates, and Alice suggested a way to pay for them, and
 * Bob agreed.
 *
 * The terms for each query are as follows:
 * - If the price of a chocolate is less than or equal to ki, Bob pays for it.
 * - Otherwise, Bob pays ki of it, and Alice pays the rest.
 *
 * Bob wants to select exactly mi chocolates such that his relative loss is minimized, more
 * formally, if, in total, Alice has paid ai and Bob has paid bi, Bob wants to minimize bi - ai.
 *
 * Return an integer array ans where ans[i] is Bob's minimum relative loss possible for queries[i].
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [prices: unknown, queries: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (prices: unknown, queries: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
