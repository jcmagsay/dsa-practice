import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2409,
  slug: "count-days-spent-together",
  title: "Count Days Spent Together",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-days-spent-together/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
