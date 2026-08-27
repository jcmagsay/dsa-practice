import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2178,
  slug: "maximum-split-of-positive-even-integers",
  title: "Maximum Split of Positive Even Integers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-split-of-positive-even-integers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
