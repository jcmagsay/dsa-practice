import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2815,
  slug: "max-pair-sum-in-an-array",
  title: "Max Pair Sum in an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/max-pair-sum-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
