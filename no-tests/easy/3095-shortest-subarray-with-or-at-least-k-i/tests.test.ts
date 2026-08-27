import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3095,
  slug: "shortest-subarray-with-or-at-least-k-i",
  title: "Shortest Subarray With OR at Least K I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
