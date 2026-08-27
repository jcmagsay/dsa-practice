import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 599,
  slug: "minimum-index-sum-of-two-lists",
  title: "Minimum Index Sum of Two Lists",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-index-sum-of-two-lists/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
