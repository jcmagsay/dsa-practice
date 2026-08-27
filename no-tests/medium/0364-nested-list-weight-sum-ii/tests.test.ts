import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 364,
  slug: "nested-list-weight-sum-ii",
  title: "Nested List Weight Sum II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/nested-list-weight-sum-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
