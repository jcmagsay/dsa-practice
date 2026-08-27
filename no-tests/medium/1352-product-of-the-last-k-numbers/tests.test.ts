import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1352,
  slug: "product-of-the-last-k-numbers",
  title: "Product of the Last K Numbers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/product-of-the-last-k-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
