import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2336,
  slug: "smallest-number-in-infinite-set",
  title: "Smallest Number in Infinite Set",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-number-in-infinite-set/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
