import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 992,
  slug: "subarrays-with-k-different-integers",
  title: "Subarrays with K Different Integers",
  difficulty: "hard",
  url: "https://leetcode.com/problems/subarrays-with-k-different-integers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
