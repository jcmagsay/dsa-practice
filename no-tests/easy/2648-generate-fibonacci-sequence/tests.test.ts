import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2648,
  slug: "generate-fibonacci-sequence",
  title: "Generate Fibonacci Sequence",
  difficulty: "easy",
  url: "https://leetcode.com/problems/generate-fibonacci-sequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
