import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1081,
  slug: "smallest-subsequence-of-distinct-characters",
  title: "Smallest Subsequence of Distinct Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
