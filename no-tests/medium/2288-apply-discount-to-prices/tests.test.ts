import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2288,
  slug: "apply-discount-to-prices",
  title: "Apply Discount to Prices",
  difficulty: "medium",
  url: "https://leetcode.com/problems/apply-discount-to-prices/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
