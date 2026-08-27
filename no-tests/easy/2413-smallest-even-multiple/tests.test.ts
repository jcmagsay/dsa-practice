import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2413,
  slug: "smallest-even-multiple",
  title: "Smallest Even Multiple",
  difficulty: "easy",
  url: "https://leetcode.com/problems/smallest-even-multiple/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
