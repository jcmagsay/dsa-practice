import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1252,
  slug: "cells-with-odd-values-in-a-matrix",
  title: "Cells with Odd Values in a Matrix",
  difficulty: "easy",
  url: "https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
