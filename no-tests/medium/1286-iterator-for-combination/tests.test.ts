import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1286,
  slug: "iterator-for-combination",
  title: "Iterator for Combination",
  difficulty: "medium",
  url: "https://leetcode.com/problems/iterator-for-combination/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
