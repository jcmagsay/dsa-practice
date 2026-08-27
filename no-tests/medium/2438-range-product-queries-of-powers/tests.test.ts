import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2438,
  slug: "range-product-queries-of-powers",
  title: "Range Product Queries of Powers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/range-product-queries-of-powers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
