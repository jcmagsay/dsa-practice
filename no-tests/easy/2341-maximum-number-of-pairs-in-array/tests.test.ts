import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2341,
  slug: "maximum-number-of-pairs-in-array",
  title: "Maximum Number of Pairs in Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-number-of-pairs-in-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
