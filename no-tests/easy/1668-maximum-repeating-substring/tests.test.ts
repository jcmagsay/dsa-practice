import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1668,
  slug: "maximum-repeating-substring",
  title: "Maximum Repeating Substring",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-repeating-substring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
