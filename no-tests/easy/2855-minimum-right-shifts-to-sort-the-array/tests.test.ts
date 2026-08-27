import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2855,
  slug: "minimum-right-shifts-to-sort-the-array",
  title: "Minimum Right Shifts to Sort the Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-right-shifts-to-sort-the-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
