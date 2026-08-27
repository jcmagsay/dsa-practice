import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 918,
  slug: "maximum-sum-circular-subarray",
  title: "Maximum Sum Circular Subarray",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-sum-circular-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
