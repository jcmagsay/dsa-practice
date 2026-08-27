import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 702,
  slug: "search-in-a-sorted-array-of-unknown-size",
  title: "Search in a Sorted Array of Unknown Size",
  difficulty: "medium",
  url: "https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
