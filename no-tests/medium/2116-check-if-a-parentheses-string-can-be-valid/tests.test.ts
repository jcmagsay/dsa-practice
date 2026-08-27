import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2116,
  slug: "check-if-a-parentheses-string-can-be-valid",
  title: "Check if a Parentheses String Can Be Valid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
