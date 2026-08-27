import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1986,
  slug: "minimum-number-of-work-sessions-to-finish-the-tasks",
  title: "Minimum Number of Work Sessions to Finish the Tasks",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
