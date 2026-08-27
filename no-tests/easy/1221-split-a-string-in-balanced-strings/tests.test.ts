import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1221,
  slug: "split-a-string-in-balanced-strings",
  title: "Split a String in Balanced Strings",
  difficulty: "easy",
  url: "https://leetcode.com/problems/split-a-string-in-balanced-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
