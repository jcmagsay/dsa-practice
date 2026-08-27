import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2482,
  slug: "difference-between-ones-and-zeros-in-row-and-column",
  title: "Difference Between Ones and Zeros in Row and Column",
  difficulty: "medium",
  url: "https://leetcode.com/problems/difference-between-ones-and-zeros-in-row-and-column/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
