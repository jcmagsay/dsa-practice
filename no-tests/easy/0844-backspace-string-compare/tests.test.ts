import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 844,
  slug: "backspace-string-compare",
  title: "Backspace String Compare",
  difficulty: "easy",
  url: "https://leetcode.com/problems/backspace-string-compare/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
