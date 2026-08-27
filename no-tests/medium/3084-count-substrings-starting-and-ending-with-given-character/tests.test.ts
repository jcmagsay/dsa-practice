import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3084,
  slug: "count-substrings-starting-and-ending-with-given-character",
  title: "Count Substrings Starting and Ending with Given Character",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
