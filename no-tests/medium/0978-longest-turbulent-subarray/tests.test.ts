import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 978,
  slug: "longest-turbulent-subarray",
  title: "Longest Turbulent Subarray",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-turbulent-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
