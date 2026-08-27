import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2864,
  slug: "maximum-odd-binary-number",
  title: "Maximum Odd Binary Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-odd-binary-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
