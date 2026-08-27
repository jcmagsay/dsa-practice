/**
 * 731. My Calendar II
 * https://leetcode.com/problems/my-calendar-ii/
 * Difficulty: Medium
 *
 * You are implementing a program to use as your calendar. We can add a new event if adding the
 * event will not cause a triple booking.
 *
 * A triple booking happens when three events have some non-empty intersection (i.e., some moment
 * is common to all the three events.).
 *
 * The event can be represented as a pair of integers startTime and endTime that represents a
 * booking on the half-open interval [startTime, endTime), the range of real numbers x such that
 * startTime <= x < endTime.
 *
 * Implement the MyCalendarTwo class:
 * - MyCalendarTwo() Initializes the calendar object.
 * - boolean book(int startTime, int endTime) Returns true if the event can be added to the calendar
 *   successfully without causing a triple booking. Otherwise, return false and do not add the event
 *   to the calendar.
 */

import { NotImplementedError } from "../../../DsaSolution.ts";

// ---------- Types ----------
export type Args = [startTime: unknown, endTime: unknown];
export type Result = unknown;

// ========== START: YOUR SOLUTION ==========
// Replace this function body. Do not edit below the END marker.
export const solve = (startTime: unknown, endTime: unknown): unknown => {
  throw new NotImplementedError();
};

// ========== END: YOUR SOLUTION ==========
