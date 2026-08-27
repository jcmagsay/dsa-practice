import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2566,
  slug: "maximum-difference-by-remapping-a-digit",
  title: "Maximum Difference by Remapping a Digit",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-difference-by-remapping-a-digit/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
