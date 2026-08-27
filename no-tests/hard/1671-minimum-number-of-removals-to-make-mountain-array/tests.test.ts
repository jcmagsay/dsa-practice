import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1671,
  slug: "minimum-number-of-removals-to-make-mountain-array",
  title: "Minimum Number of Removals to Make Mountain Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
