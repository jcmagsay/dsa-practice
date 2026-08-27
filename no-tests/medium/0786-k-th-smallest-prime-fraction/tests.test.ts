import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 786,
  slug: "k-th-smallest-prime-fraction",
  title: "K-th Smallest Prime Fraction",
  difficulty: "medium",
  url: "https://leetcode.com/problems/k-th-smallest-prime-fraction/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
