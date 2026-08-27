import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1357,
  slug: "apply-discount-every-n-orders",
  title: "Apply Discount Every n Orders",
  difficulty: "medium",
  url: "https://leetcode.com/problems/apply-discount-every-n-orders/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
