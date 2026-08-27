import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 410,
  slug: "split-array-largest-sum",
  title: "Split Array Largest Sum",
  difficulty: "hard",
  url: "https://leetcode.com/problems/split-array-largest-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
