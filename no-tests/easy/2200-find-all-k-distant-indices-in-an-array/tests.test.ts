import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2200,
  slug: "find-all-k-distant-indices-in-an-array",
  title: "Find All K-Distant Indices in an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
