import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1477,
  slug: "find-two-non-overlapping-sub-arrays-each-with-target-sum",
  title: "Find Two Non-overlapping Sub-arrays Each With Target Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
