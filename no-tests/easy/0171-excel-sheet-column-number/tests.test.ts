import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 171,
  slug: "excel-sheet-column-number",
  title: "Excel Sheet Column Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/excel-sheet-column-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
