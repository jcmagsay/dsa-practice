import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2401,
  slug: "longest-nice-subarray",
  title: "Longest Nice Subarray",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-nice-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
