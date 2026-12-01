import { isDeepStrictEqual } from "node:util";
import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Meeting, type Result } from "./solution.ts";

const planning = { title: "Planning", start: 540, end: 600 };
const review = { title: "Review", start: 660, end: 720 };
const prep = { title: "Interview prep", start: 600, end: 660 };

function appointment(start: number, end: number, title = "Proposed"): Meeting {
  return { title, start, end };
}

const solution: DsaSolution<Args, Result> = {
  id: 9001,
  slug: "meeting-booking",
  title: "Meeting Booking",
  difficulty: "easy",
  url: "solutions/easy/9001-meeting-booking/README.md",
  argumentNames: ["calendar", "meeting"],
  solve(calendar, meeting) {
    const original = structuredClone(calendar);
    const result = solve(calendar, meeting);
    if (!isDeepStrictEqual(calendar, original))
      throw new Error("The original calendar was modified.");
    if (result === calendar)
      throw new Error("A successful booking must return a new calendar.");
    return result;
  },
  normalize: (result) =>
    result === null
      ? null
      : [...result].sort(
          (a, b) =>
            a.start - b.start ||
            a.end - b.end ||
            (a.title < b.title ? -1 : Number(a.title > b.title)),
        ),
  tests: {
    obvious: [
      {
        name: "fits between two meetings with both endpoints touching",
        input: [[planning, review], prep],
        expected: [planning, prep, review],
      },
      {
        name: "books the first meeting in an empty calendar",
        input: [[], planning],
        expected: [planning],
      },
      {
        name: "books a meeting before the existing schedule",
        input: [[review], planning],
        expected: [planning, review],
      },
      {
        name: "rejects a meeting that starts during an existing meeting",
        input: [[planning], appointment(580, 620)],
        expected: null,
      },
      {
        name: "rejects a meeting that ends during an existing meeting",
        input: [[review], appointment(630, 690)],
        expected: null,
      },
    ],
    edgeCases: [
      {
        name: "rejects a proposal fully inside an existing meeting",
        input: [[planning], appointment(550, 570)],
        expected: null,
      },
      {
        name: "rejects a proposal that fully covers an existing meeting",
        input: [[planning], appointment(530, 610)],
        expected: null,
      },
      {
        name: "rejects identical times even with a different title",
        input: [[planning], appointment(540, 600)],
        expected: null,
      },
      {
        name: "checks later entries in an unsorted calendar for conflicts",
        input: [[review, planning], appointment(599, 600)],
        expected: null,
      },
      {
        name: "preserves an unsorted calendar when adding a meeting with a reused title",
        input: [[review, planning], appointment(720, 721, "Planning")],
        expected: [review, planning, appointment(720, 721, "Planning")],
      },
    ],
  },
};

DsaSolutions.register(solution);
