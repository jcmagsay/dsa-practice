import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2133,
  slug: "check-if-every-row-and-column-contains-all-numbers",
  title: "Check if Every Row and Column Contains All Numbers",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
