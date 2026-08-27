import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 373,
  slug: "find-k-pairs-with-smallest-sums",
  title: "Find K Pairs with Smallest Sums",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
