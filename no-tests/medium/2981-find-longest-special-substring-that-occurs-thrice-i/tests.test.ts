import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2981,
  slug: "find-longest-special-substring-that-occurs-thrice-i",
  title: "Find Longest Special Substring That Occurs Thrice I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
