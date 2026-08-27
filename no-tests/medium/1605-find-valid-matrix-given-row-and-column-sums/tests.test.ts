import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1605,
  slug: "find-valid-matrix-given-row-and-column-sums",
  title: "Find Valid Matrix Given Row and Column Sums",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
