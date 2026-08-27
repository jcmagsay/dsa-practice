import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 477,
  slug: "total-hamming-distance",
  title: "Total Hamming Distance",
  difficulty: "medium",
  url: "https://leetcode.com/problems/total-hamming-distance/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
