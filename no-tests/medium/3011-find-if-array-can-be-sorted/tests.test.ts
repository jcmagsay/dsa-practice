import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3011,
  slug: "find-if-array-can-be-sorted",
  title: "Find if Array Can Be Sorted",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-if-array-can-be-sorted/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
