import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1334,
  slug: "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance",
  title:
    "Find the City With the Smallest Number of Neighbors at a Threshold Distance",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
