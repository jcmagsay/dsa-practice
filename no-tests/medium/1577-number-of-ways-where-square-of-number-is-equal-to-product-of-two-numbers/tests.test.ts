import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1577,
  slug: "number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers",
  title:
    "Number of Ways Where Square of Number Is Equal to Product of Two Numbers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
