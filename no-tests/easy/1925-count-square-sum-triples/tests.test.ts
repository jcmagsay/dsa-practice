import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1925,
  slug: "count-square-sum-triples",
  title: "Count Square Sum Triples",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-square-sum-triples/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
