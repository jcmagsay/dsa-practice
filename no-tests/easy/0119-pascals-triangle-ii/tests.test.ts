import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 119,
  slug: "pascals-triangle-ii",
  title: "Pascal's Triangle II",
  difficulty: "easy",
  url: "https://leetcode.com/problems/pascals-triangle-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
