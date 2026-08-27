import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2234,
  slug: "maximum-total-beauty-of-the-gardens",
  title: "Maximum Total Beauty of the Gardens",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-total-beauty-of-the-gardens/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
