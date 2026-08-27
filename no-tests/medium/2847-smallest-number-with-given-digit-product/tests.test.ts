import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2847,
  slug: "smallest-number-with-given-digit-product",
  title: "Smallest Number With Given Digit Product",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-number-with-given-digit-product/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
