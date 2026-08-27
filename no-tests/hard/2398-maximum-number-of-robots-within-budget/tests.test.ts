import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2398,
  slug: "maximum-number-of-robots-within-budget",
  title: "Maximum Number of Robots Within Budget",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-robots-within-budget/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
