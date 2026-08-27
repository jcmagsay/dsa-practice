import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1376,
  slug: "time-needed-to-inform-all-employees",
  title: "Time Needed to Inform All Employees",
  difficulty: "medium",
  url: "https://leetcode.com/problems/time-needed-to-inform-all-employees/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
