import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 628,
  slug: "maximum-product-of-three-numbers",
  title: "Maximum Product of Three Numbers",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-product-of-three-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
