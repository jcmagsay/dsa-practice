import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2089,
  slug: "find-target-indices-after-sorting-array",
  title: "Find Target Indices After Sorting Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-target-indices-after-sorting-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
