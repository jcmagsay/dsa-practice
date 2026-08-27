import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2174,
  slug: "remove-all-ones-with-row-and-column-flips-ii",
  title: "Remove All Ones With Row and Column Flips II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
