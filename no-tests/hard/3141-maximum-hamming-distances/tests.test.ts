import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3141,
  slug: "maximum-hamming-distances",
  title: "Maximum Hamming Distances",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-hamming-distances/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
