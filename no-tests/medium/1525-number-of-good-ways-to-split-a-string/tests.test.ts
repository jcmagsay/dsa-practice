import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1525,
  slug: "number-of-good-ways-to-split-a-string",
  title: "Number of Good Ways to Split a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-good-ways-to-split-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
