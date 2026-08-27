import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 95,
  slug: "unique-binary-search-trees-ii",
  title: "Unique Binary Search Trees II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/unique-binary-search-trees-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
