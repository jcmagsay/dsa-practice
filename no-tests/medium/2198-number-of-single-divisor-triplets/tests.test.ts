import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2198,
  slug: "number-of-single-divisor-triplets",
  title: "Number of Single Divisor Triplets",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-single-divisor-triplets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
