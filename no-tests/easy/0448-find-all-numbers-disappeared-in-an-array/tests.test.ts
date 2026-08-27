import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 448,
  slug: "find-all-numbers-disappeared-in-an-array",
  title: "Find All Numbers Disappeared in an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
