import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2048,
  slug: "next-greater-numerically-balanced-number",
  title: "Next Greater Numerically Balanced Number",
  difficulty: "medium",
  url: "https://leetcode.com/problems/next-greater-numerically-balanced-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
