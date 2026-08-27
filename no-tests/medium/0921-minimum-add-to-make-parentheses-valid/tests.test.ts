import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 921,
  slug: "minimum-add-to-make-parentheses-valid",
  title: "Minimum Add to Make Parentheses Valid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
