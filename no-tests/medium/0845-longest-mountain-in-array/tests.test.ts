import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 845,
  slug: "longest-mountain-in-array",
  title: "Longest Mountain in Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-mountain-in-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
