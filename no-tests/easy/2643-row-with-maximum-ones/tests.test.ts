import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2643,
  slug: "row-with-maximum-ones",
  title: "Row With Maximum Ones",
  difficulty: "easy",
  url: "https://leetcode.com/problems/row-with-maximum-ones/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
