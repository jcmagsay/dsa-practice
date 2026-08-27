import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1348,
  slug: "tweet-counts-per-frequency",
  title: "Tweet Counts Per Frequency",
  difficulty: "medium",
  url: "https://leetcode.com/problems/tweet-counts-per-frequency/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
