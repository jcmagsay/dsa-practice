import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 523,
  slug: "continuous-subarray-sum",
  title: "Continuous Subarray Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/continuous-subarray-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
