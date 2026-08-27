/**
 * 1733. Minimum Number of People to Teach
 * https://leetcode.com/problems/minimum-number-of-people-to-teach/
 * Difficulty: Medium
 *
 * On a social network consisting of m users and some friendships between users, two users can
 * communicate with each other if they know a common language.
 *
 * You are given an integer n, an array languages, and an array friendships where:
 * - There are n languages numbered 1 through n,
 * - languages[i] is the set of languages the ith user knows, and
 * - friendships[i] = [ui, vi] denotes a friendship between the users ui and vi.
 *
 * You can choose one language and teach it to some users so that all friends can communicate
 * with each other. Return the minimum number of users you need to teach.
 *
 * Note that friendships are not transitive, meaning if x is a friend of y and y is a friend of
 * z, this doesn't guarantee that x is a friend of z.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [n: unknown, languages: unknown, friendships: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (
  n: unknown,
  languages: unknown,
  friendships: unknown,
): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
