import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2022,
  slug: "convert-1d-array-into-2d-array",
  title: "Convert 1D Array Into 2D Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/convert-1d-array-into-2d-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
