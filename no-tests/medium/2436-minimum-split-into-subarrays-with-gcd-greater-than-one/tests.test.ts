import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2436,
  slug: "minimum-split-into-subarrays-with-gcd-greater-than-one",
  title: "Minimum Split Into Subarrays With GCD Greater Than One",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
