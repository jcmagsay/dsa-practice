/**
 * 2213. Longest Substring of One Repeating Character
 * https://leetcode.com/problems/longest-substring-of-one-repeating-character/
 * Difficulty: Hard
 *
 * You are given a 0-indexed string s. You are also given a 0-indexed string queryCharacters of
 * length k and a 0-indexed array of integer indices queryIndices of length k, both of which are
 * used to describe k queries.
 *
 * The ith query updates the character in s at index queryIndices[i] to the character
 * queryCharacters[i].
 *
 * Return an array lengths of length k where lengths[i] is the length of the longest substring of
 * s consisting of only one repeating character after the ith query is performed.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [
  s: unknown,
  queryCharacters: unknown,
  queryIndices: unknown,
];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  s: unknown,
  queryCharacters: unknown,
  queryIndices: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
