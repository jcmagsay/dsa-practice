import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1956,
  slug: "minimum-time-for-k-virus-variants-to-spread",
  title: "Minimum Time For K Virus Variants to Spread",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
