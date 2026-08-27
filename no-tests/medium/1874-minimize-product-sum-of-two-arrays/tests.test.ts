import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1874,
  slug: "minimize-product-sum-of-two-arrays",
  title: "Minimize Product Sum of Two Arrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimize-product-sum-of-two-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
