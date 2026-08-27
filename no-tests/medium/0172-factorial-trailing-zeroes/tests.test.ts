import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 172,
  slug: "factorial-trailing-zeroes",
  title: "Factorial Trailing Zeroes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/factorial-trailing-zeroes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
