import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1200,
  slug: "minimum-absolute-difference",
  title: "Minimum Absolute Difference",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-absolute-difference/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
