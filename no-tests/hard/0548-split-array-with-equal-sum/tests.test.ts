import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 548,
  slug: "split-array-with-equal-sum",
  title: "Split Array with Equal Sum",
  difficulty: "hard",
  url: "https://leetcode.com/problems/split-array-with-equal-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
