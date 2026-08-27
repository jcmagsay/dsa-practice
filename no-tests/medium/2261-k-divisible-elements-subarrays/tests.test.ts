import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2261,
  slug: "k-divisible-elements-subarrays",
  title: "K Divisible Elements Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/k-divisible-elements-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
