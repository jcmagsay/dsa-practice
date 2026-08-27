import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3450,
  slug: "maximum-students-on-a-single-bench",
  title: "Maximum Students on a Single Bench",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-students-on-a-single-bench/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
