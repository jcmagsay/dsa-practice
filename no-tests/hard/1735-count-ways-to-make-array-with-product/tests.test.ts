import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1735,
  slug: "count-ways-to-make-array-with-product",
  title: "Count Ways to Make Array With Product",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-ways-to-make-array-with-product/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
