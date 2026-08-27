import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 719,
  slug: "find-k-th-smallest-pair-distance",
  title: "Find K-th Smallest Pair Distance",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-k-th-smallest-pair-distance/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
