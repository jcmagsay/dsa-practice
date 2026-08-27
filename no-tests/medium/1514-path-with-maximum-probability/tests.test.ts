import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1514,
  slug: "path-with-maximum-probability",
  title: "Path with Maximum Probability",
  difficulty: "medium",
  url: "https://leetcode.com/problems/path-with-maximum-probability/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
