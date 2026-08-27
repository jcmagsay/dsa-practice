import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 96,
  slug: "unique-binary-search-trees",
  title: "Unique Binary Search Trees",
  difficulty: "medium",
  url: "https://leetcode.com/problems/unique-binary-search-trees/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
