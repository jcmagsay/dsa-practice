import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2284,
  slug: "sender-with-largest-word-count",
  title: "Sender With Largest Word Count",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sender-with-largest-word-count/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
