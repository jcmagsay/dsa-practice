import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1093,
  slug: "statistics-from-a-large-sample",
  title: "Statistics from a Large Sample",
  difficulty: "medium",
  url: "https://leetcode.com/problems/statistics-from-a-large-sample/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
