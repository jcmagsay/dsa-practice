import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1796,
  slug: "second-largest-digit-in-a-string",
  title: "Second Largest Digit in a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/second-largest-digit-in-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
