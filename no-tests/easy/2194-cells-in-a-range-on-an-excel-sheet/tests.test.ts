import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2194,
  slug: "cells-in-a-range-on-an-excel-sheet",
  title: "Cells in a Range on an Excel Sheet",
  difficulty: "easy",
  url: "https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
