import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 862,
  slug: "shortest-subarray-with-sum-at-least-k",
  title: "Shortest Subarray with Sum at Least K",
  difficulty: "hard",
  url: "https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
