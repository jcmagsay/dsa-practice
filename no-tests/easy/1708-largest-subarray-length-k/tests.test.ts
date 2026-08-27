import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1708,
  slug: "largest-subarray-length-k",
  title: "Largest Subarray Length K",
  difficulty: "easy",
  url: "https://leetcode.com/problems/largest-subarray-length-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
