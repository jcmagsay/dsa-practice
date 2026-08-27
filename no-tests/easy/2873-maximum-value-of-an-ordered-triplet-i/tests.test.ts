import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2873,
  slug: "maximum-value-of-an-ordered-triplet-i",
  title: "Maximum Value of an Ordered Triplet I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
