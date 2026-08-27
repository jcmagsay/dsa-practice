import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3178,
  slug: "find-the-child-who-has-the-ball-after-k-seconds",
  title: "Find the Child Who Has the Ball After K Seconds",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-child-who-has-the-ball-after-k-seconds/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
