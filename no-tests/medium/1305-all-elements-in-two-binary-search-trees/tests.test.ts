import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1305,
  slug: "all-elements-in-two-binary-search-trees",
  title: "All Elements in Two Binary Search Trees",
  difficulty: "medium",
  url: "https://leetcode.com/problems/all-elements-in-two-binary-search-trees/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
