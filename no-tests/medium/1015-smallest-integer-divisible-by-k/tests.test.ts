import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1015,
  slug: "smallest-integer-divisible-by-k",
  title: "Smallest Integer Divisible by K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-integer-divisible-by-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
