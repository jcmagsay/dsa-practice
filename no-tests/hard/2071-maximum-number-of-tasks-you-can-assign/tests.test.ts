import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2071,
  slug: "maximum-number-of-tasks-you-can-assign",
  title: "Maximum Number of Tasks You Can Assign",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-tasks-you-can-assign/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
