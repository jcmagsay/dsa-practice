import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 961,
  slug: "n-repeated-element-in-size-2n-array",
  title: "N-Repeated Element in Size 2N Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/n-repeated-element-in-size-2n-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
