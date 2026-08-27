import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2025,
  slug: "maximum-number-of-ways-to-partition-an-array",
  title: "Maximum Number of Ways to Partition an Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
