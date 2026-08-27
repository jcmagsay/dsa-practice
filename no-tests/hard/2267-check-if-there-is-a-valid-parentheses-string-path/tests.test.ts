import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2267,
  slug: "check-if-there-is-a-valid-parentheses-string-path",
  title: "Check if There Is a Valid Parentheses String Path",
  difficulty: "hard",
  url: "https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
