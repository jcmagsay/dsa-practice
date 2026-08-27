import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2874,
  slug: "maximum-value-of-an-ordered-triplet-ii",
  title: "Maximum Value of an Ordered Triplet II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
