import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1330,
  slug: "reverse-subarray-to-maximize-array-value",
  title: "Reverse Subarray To Maximize Array Value",
  difficulty: "hard",
  url: "https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
