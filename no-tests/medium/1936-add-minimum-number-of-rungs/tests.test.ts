import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1936,
  slug: "add-minimum-number-of-rungs",
  title: "Add Minimum Number of Rungs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/add-minimum-number-of-rungs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
