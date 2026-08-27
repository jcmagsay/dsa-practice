import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3289,
  slug: "the-two-sneaky-numbers-of-digitville",
  title: "The Two Sneaky Numbers of Digitville",
  difficulty: "easy",
  url: "https://leetcode.com/problems/the-two-sneaky-numbers-of-digitville/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
