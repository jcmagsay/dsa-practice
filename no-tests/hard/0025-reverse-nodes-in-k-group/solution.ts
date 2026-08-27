/**
 * 25. Reverse Nodes in k-Group
 * https://leetcode.com/problems/reverse-nodes-in-k-group/
 * Difficulty: Hard
 *
 * Given the head of a linked list, reverse the nodes of the list k at a time,
 * and return the modified list.
 *
 * k is a positive integer and is less than or equal to the length of the linked
 * list. If the number of nodes is not a multiple of k then left-out nodes, in
 * the end, should remain as it is.
 *
 * You may not alter the values in the list's nodes, only nodes themselves may
 * be changed.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";
import type { ListNode } from "../../../structures/List.ts";

// ---------- Types ----------
export type Args = [head: ListNode | null, k: number];
export type Result = ListNode | null;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (head: ListNode | null, k: number): ListNode | null => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
