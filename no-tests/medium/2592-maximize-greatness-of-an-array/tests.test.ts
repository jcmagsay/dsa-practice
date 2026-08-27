import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2592,
  slug: "maximize-greatness-of-an-array",
  title: "Maximize Greatness of an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximize-greatness-of-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
