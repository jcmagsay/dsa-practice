import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2804,
  slug: "array-prototype-foreach",
  title: "Array Prototype ForEach",
  difficulty: "easy",
  url: "https://leetcode.com/problems/array-prototype-foreach/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
