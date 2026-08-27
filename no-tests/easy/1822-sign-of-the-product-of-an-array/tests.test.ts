import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1822,
  slug: "sign-of-the-product-of-an-array",
  title: "Sign of the Product of an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sign-of-the-product-of-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
