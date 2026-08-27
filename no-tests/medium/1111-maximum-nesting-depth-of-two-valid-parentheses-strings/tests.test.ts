import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1111,
  slug: "maximum-nesting-depth-of-two-valid-parentheses-strings",
  title: "Maximum Nesting Depth of Two Valid Parentheses Strings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-nesting-depth-of-two-valid-parentheses-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
