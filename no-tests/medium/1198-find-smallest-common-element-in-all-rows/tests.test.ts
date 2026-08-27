import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1198,
  slug: "find-smallest-common-element-in-all-rows",
  title: "Find Smallest Common Element in All Rows",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-smallest-common-element-in-all-rows/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
