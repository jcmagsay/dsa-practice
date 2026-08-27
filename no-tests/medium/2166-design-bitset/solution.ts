/**
 * 2166. Design Bitset
 * https://leetcode.com/problems/design-bitset/
 * Difficulty: Medium
 *
 * A Bitset is a data structure that compactly stores bits.
 *
 * Implement the Bitset class:
 * - Bitset(int size) Initializes the Bitset with size bits, all of which are 0.
 * - void fix(int idx) Updates the value of the bit at the index idx to 1. If the value was
 *   already 1, no change occurs.
 * - void unfix(int idx) Updates the value of the bit at the index idx to 0. If the value
 *   was already 0, no change occurs.
 * - void flip() Flips the values of each bit in the Bitset. In other words, all bits with
 *   value 0 will now have value 1 and vice versa.
 * - boolean all() Checks if the value of each bit in the Bitset is 1. Returns true if it
 *   satisfies the condition, false otherwise.
 * - boolean one() Checks if there is at least one bit in the Bitset with value 1. Returns
 *   true if it satisfies the condition, false otherwise.
 * - int count() Returns the total number of bits in the Bitset which have value 1.
 * - String toString() Returns the current composition of the Bitset. Note that in the
 *   resultant string, the character at the ith index should coincide with the value at
 *   the ith bit of the Bitset.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [size: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (size: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
