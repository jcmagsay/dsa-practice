import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2516,
  slug: "take-k-of-each-character-from-left-and-right",
  title: "Take K of Each Character From Left and Right",
  difficulty: "medium",
  url: "https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
