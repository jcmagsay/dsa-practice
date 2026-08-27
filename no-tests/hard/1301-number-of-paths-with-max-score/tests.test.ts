import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1301,
  slug: "number-of-paths-with-max-score",
  title: "Number of Paths with Max Score",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-paths-with-max-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
