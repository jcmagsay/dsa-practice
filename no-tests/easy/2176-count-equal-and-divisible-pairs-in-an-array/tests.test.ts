import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2176,
  slug: "count-equal-and-divisible-pairs-in-an-array",
  title: "Count Equal and Divisible Pairs in an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
