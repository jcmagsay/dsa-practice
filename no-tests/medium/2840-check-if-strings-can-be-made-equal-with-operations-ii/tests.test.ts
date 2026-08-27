import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2840,
  slug: "check-if-strings-can-be-made-equal-with-operations-ii",
  title: "Check if Strings Can be Made Equal With Operations II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
