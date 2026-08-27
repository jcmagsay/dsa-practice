import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2872,
  slug: "maximum-number-of-k-divisible-components",
  title: "Maximum Number of K-Divisible Components",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-k-divisible-components/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
