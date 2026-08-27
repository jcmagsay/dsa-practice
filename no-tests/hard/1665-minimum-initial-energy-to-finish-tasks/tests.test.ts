import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1665,
  slug: "minimum-initial-energy-to-finish-tasks",
  title: "Minimum Initial Energy to Finish Tasks",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
