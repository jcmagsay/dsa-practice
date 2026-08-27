import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2495,
  slug: "number-of-subarrays-having-even-product",
  title: "Number of Subarrays Having Even Product",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-subarrays-having-even-product/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
