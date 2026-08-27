import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1788,
  slug: "maximize-the-beauty-of-the-garden",
  title: "Maximize the Beauty of the Garden",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximize-the-beauty-of-the-garden/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
