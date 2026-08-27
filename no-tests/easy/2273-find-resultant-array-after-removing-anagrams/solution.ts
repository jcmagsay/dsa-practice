/**
 * 2273. Find Resultant Array After Removing Anagrams
 * https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/
 * Difficulty: Easy
 *
 * You are given a 0-indexed string array words, where words[i] consists of lowercase
 * English letters.
 *
 * In one operation, select any index i such that 0 < i < words.length and words[i - 1] and
 * words[i] are anagrams, and delete words[i] from words. Keep performing this operation as
 * long as you can select an index that satisfies the conditions.
 *
 * Return words after performing all operations. It can be shown that selecting the indices
 * for each operation in any arbitrary order will lead to the same result.
 *
 * An Anagram is a word or phrase formed by rearranging the letters of a different word or
 * phrase using all the original letters exactly once. For example, "dacb" is an anagram of
 * "abdc".
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [words: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (words: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
