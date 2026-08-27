import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1982,
  slug: "find-array-given-subset-sums",
  title: "Find Array Given Subset Sums",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-array-given-subset-sums/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
