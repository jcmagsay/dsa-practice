import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 738,
  slug: "monotone-increasing-digits",
  title: "Monotone Increasing Digits",
  difficulty: "medium",
  url: "https://leetcode.com/problems/monotone-increasing-digits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
