import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 346,
  slug: "moving-average-from-data-stream",
  title: "Moving Average from Data Stream",
  difficulty: "easy",
  url: "https://leetcode.com/problems/moving-average-from-data-stream/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
