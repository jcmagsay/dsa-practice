import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1808,
  slug: "maximize-number-of-nice-divisors",
  title: "Maximize Number of Nice Divisors",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximize-number-of-nice-divisors/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
