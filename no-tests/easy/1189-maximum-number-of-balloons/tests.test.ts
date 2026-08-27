import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1189,
  slug: "maximum-number-of-balloons",
  title: "Maximum Number of Balloons",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-number-of-balloons/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
