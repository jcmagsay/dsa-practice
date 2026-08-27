import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3005,
  slug: "count-elements-with-maximum-frequency",
  title: "Count Elements With Maximum Frequency",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-elements-with-maximum-frequency/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
