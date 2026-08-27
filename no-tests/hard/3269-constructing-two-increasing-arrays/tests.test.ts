import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3269,
  slug: "constructing-two-increasing-arrays",
  title: "Constructing Two Increasing Arrays",
  difficulty: "hard",
  url: "https://leetcode.com/problems/constructing-two-increasing-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
