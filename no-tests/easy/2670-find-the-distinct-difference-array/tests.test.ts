import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2670,
  slug: "find-the-distinct-difference-array",
  title: "Find the Distinct Difference Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-distinct-difference-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
