import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 800,
  slug: "similar-rgb-color",
  title: "Similar RGB Color",
  difficulty: "easy",
  url: "https://leetcode.com/problems/similar-rgb-color/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
