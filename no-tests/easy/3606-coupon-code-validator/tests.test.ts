import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3606,
  slug: "coupon-code-validator",
  title: "Coupon Code Validator",
  difficulty: "easy",
  url: "https://leetcode.com/problems/coupon-code-validator/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
