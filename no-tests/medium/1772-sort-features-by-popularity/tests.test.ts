import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1772,
  slug: "sort-features-by-popularity",
  title: "Sort Features by Popularity",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sort-features-by-popularity/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
