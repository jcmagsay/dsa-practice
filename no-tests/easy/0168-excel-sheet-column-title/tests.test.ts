import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 168,
  slug: "excel-sheet-column-title",
  title: "Excel Sheet Column Title",
  difficulty: "easy",
  url: "https://leetcode.com/problems/excel-sheet-column-title/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
