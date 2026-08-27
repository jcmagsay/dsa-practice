import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2634,
  slug: "filter-elements-from-array",
  title: "Filter Elements from Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/filter-elements-from-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
