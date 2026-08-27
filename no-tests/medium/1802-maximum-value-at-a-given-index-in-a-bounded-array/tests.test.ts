import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1802,
  slug: "maximum-value-at-a-given-index-in-a-bounded-array",
  title: "Maximum Value at a Given Index in a Bounded Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
