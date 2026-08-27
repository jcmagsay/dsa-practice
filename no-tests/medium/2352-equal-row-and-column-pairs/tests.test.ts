import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2352,
  slug: "equal-row-and-column-pairs",
  title: "Equal Row and Column Pairs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/equal-row-and-column-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
