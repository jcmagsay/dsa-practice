import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1337,
  slug: "the-k-weakest-rows-in-a-matrix",
  title: "The K Weakest Rows in a Matrix",
  difficulty: "easy",
  url: "https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
