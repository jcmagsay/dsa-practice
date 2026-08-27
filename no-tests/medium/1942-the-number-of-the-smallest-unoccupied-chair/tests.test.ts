import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1942,
  slug: "the-number-of-the-smallest-unoccupied-chair",
  title: "The Number of the Smallest Unoccupied Chair",
  difficulty: "medium",
  url: "https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
