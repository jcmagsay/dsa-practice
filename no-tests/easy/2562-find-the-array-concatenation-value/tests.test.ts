import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2562,
  slug: "find-the-array-concatenation-value",
  title: "Find the Array Concatenation Value",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-array-concatenation-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
