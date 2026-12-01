/**
 * 9001. Meeting Booking
 * Original practice exercise
 * Difficulty: Easy
 *
 * Given a calendar and a proposed meeting, return a new calendar containing
 * all existing meetings plus the proposed meeting. If the proposed meeting
 * overlaps any existing meeting, return null.
 *
 * Meetings that touch at a start or end time do not overlap. Leave the original
 * calendar untouched. The returned calendar can list meetings in any order.
 */

import { isConstructorDeclaration } from "typescript";
import { NotImplementedError } from "../../../DsaSolution.ts";

export type Meeting = {
  title: string;
  start: number; // Minutes after midnight
  end: number; // Minutes after midnight
};

export type Calendar = Meeting[];
export type Args = [calendar: Calendar, meeting: Meeting];
export type Result = Calendar | null;

// ========== START: YOUR SOLUTION ==========
export function bookMeeting(calendar: Calendar, meeting: Meeting): Calendar|null{
  const conflictDetected = calendar.some((cm) =>
    !(meeting.end <= cm.start || meeting.start >= cm.end)
  )

  return conflictDetected ? null : calendar.concat(meeting);
}
// ========== END: YOUR SOLUTION ==========

export { bookMeeting as solve };
