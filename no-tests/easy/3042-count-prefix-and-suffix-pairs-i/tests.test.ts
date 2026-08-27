import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3042,
  slug: "count-prefix-and-suffix-pairs-i",
  title: "Count Prefix and Suffix Pairs I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
