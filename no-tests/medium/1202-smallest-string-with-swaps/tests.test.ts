import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1202,
  slug: "smallest-string-with-swaps",
  title: "Smallest String With Swaps",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-string-with-swaps/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
