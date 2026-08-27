import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1868,
  slug: "product-of-two-run-length-encoded-arrays",
  title: "Product of Two Run-Length Encoded Arrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
