import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2169,
  slug: "count-operations-to-obtain-zero",
  title: "Count Operations to Obtain Zero",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-operations-to-obtain-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
