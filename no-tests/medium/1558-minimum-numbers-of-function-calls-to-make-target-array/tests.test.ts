import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1558,
  slug: "minimum-numbers-of-function-calls-to-make-target-array",
  title: "Minimum Numbers of Function Calls to Make Target Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
