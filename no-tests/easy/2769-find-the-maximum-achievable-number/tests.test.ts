import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2769,
  slug: "find-the-maximum-achievable-number",
  title: "Find the Maximum Achievable Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-maximum-achievable-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
