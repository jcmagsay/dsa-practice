import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1726,
  slug: "tuple-with-same-product",
  title: "Tuple with Same Product",
  difficulty: "medium",
  url: "https://leetcode.com/problems/tuple-with-same-product/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
