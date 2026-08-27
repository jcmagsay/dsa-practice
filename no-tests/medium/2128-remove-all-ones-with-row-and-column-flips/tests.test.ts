import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2128,
  slug: "remove-all-ones-with-row-and-column-flips",
  title: "Remove All Ones With Row and Column Flips",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
