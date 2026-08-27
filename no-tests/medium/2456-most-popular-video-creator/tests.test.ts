import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2456,
  slug: "most-popular-video-creator",
  title: "Most Popular Video Creator",
  difficulty: "medium",
  url: "https://leetcode.com/problems/most-popular-video-creator/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
