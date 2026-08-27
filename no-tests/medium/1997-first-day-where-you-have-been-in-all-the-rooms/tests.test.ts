import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1997,
  slug: "first-day-where-you-have-been-in-all-the-rooms",
  title: "First Day Where You Have Been in All the Rooms",
  difficulty: "medium",
  url: "https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
