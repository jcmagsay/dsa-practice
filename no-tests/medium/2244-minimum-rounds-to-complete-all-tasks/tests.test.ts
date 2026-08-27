import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2244,
  slug: "minimum-rounds-to-complete-all-tasks",
  title: "Minimum Rounds to Complete All Tasks",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
