import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2523,
  slug: "closest-prime-numbers-in-range",
  title: "Closest Prime Numbers in Range",
  difficulty: "medium",
  url: "https://leetcode.com/problems/closest-prime-numbers-in-range/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
