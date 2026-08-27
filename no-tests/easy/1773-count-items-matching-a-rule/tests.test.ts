import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1773,
  slug: "count-items-matching-a-rule",
  title: "Count Items Matching a Rule",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-items-matching-a-rule/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
