/**
 * 2156. Find Substring With Given Hash Value
 * https://leetcode.com/problems/find-substring-with-given-hash-value/
 * Difficulty: Hard
 *
 * The hash of a 0-indexed string s of length k, given integers p and m, is computed using
 * the following function:
 * - hash(s, p, m) = (val(s[0]) * p0 + val(s[1]) * p1 + ... + val(s[k-1]) * pk-1) mod m.
 *
 * Where val(s[i]) represents the index of s[i] in the alphabet from val('a') = 1 to val('z') = 26.
 *
 * You are given a string s and the integers power, modulo, k, and hashValue. Return sub, the
 * first substring of s of length k such that hash(sub, power, modulo) == hashValue.
 *
 * The test cases will be generated such that an answer always exists.
 *
 * A substring is a contiguous non-empty sequence of characters within a string.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [
  s: unknown,
  power: unknown,
  modulo: unknown,
  k: unknown,
  hashValue: unknown,
];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  s: unknown,
  power: unknown,
  modulo: unknown,
  k: unknown,
  hashValue: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
