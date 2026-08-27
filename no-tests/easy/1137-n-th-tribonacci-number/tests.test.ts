import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1137,
  slug: "n-th-tribonacci-number",
  title: "N-th Tribonacci Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/n-th-tribonacci-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
