import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 747,
  slug: "largest-number-at-least-twice-of-others",
  title: "Largest Number At Least Twice of Others",
  difficulty: "easy",
  url: "https://leetcode.com/problems/largest-number-at-least-twice-of-others/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
