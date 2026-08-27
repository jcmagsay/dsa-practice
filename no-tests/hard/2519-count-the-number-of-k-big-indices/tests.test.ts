import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2519,
  slug: "count-the-number-of-k-big-indices",
  title: "Count the Number of K-Big Indices",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-the-number-of-k-big-indices/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
