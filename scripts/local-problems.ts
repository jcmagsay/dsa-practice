// Catalog seeds for exercises authored in this repository.
export const localProblems = [
  {
    id: 9001,
    slug: "meeting-booking",
    title: "Meeting Booking",
    difficulty: "easy",
    file: "no-tests/easy/9001-meeting-booking/solution.ts",
    reviewedTests: false,
  },
  {
    id: 9002,
    slug: "find-sum",
    title: "Find Sum",
    difficulty: "easy",
    file: "no-tests/easy/9002-find-sum/solution.ts",
    reviewedTests: false,
  },
] as const;

export const localProblemIds = new Set<number>(
  localProblems.map(({ id }) => id),
);
