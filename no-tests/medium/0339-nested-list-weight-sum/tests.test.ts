import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 339,
  slug: "nested-list-weight-sum",
  title: "Nested List Weight Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/nested-list-weight-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
