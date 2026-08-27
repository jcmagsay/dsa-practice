import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 218,
  slug: "the-skyline-problem",
  title: "The Skyline Problem",
  difficulty: "hard",
  url: "https://leetcode.com/problems/the-skyline-problem/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
