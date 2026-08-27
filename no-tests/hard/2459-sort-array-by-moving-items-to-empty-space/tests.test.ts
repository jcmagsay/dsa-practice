import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2459,
  slug: "sort-array-by-moving-items-to-empty-space",
  title: "Sort Array by Moving Items to Empty Space",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sort-array-by-moving-items-to-empty-space/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
