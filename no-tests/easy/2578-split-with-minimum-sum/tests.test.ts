import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2578,
  slug: "split-with-minimum-sum",
  title: "Split With Minimum Sum",
  difficulty: "easy",
  url: "https://leetcode.com/problems/split-with-minimum-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
