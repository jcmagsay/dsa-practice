import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2332,
  slug: "the-latest-time-to-catch-a-bus",
  title: "The Latest Time to Catch a Bus",
  difficulty: "medium",
  url: "https://leetcode.com/problems/the-latest-time-to-catch-a-bus/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
